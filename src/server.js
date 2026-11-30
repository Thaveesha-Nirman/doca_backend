// Import Node's DNS module to control name-server resolution.
const dns = require("dns");
// Configure public Google and Cloudflare DNS servers for this process.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Load environment variables from the project's .env file.
require("dotenv").config();

// Import the configured Express application.
const app = require("./app");
// Import database connection and disconnection helpers.
const { connectDatabase, disconnectDatabase } = require("./config/database");
// Import the server configuration parser.
const { getServerConfig } = require("./config/env");

// Read the host, MongoDB URI, and port from environment configuration.
const { host, mongodbUri, port } = getServerConfig();

// Start HTTP listening and run a callback once the server is ready.
const server = app.listen(port, host, () => {
  // Print the local API address for developers and operators.
  console.log(`DOCA API listening on http://${host}:${port}`);
});

// Define an asynchronous function that establishes the MongoDB connection.
async function connectToMongo() {
  // Catch connection errors locally so the HTTP server can continue running.
  try {
    // Attempt to connect to MongoDB using the configured URI.
    await connectDatabase(mongodbUri);
    // Report a successful database connection.
    console.log("MongoDB connected");
  } catch (error) {
    // Report the database connection failure and its message.
    console.error(`MongoDB connection failed: ${error.message}`);
    // Warn that database-dependent endpoints will return unavailable responses.
    console.error("The API is running, but database endpoints will return 503.");
  }
}

// Define graceful shutdown behavior for termination signals.
async function shutdown(signal) {
  // Log which operating-system signal triggered shutdown.
  console.log(`${signal} received. Shutting down...`);

  // Stop accepting HTTP connections before closing database resources.
  server.close(async () => {
    // Disconnect from MongoDB after the HTTP server closes.
    await disconnectDatabase();
    // Exit the process successfully after cleanup finishes.
    process.exit(0);
  });
}

// Shut down gracefully when the process receives SIGINT.
process.on("SIGINT", () => shutdown("SIGINT"));
// Shut down gracefully when the process receives SIGTERM.
process.on("SIGTERM", () => shutdown("SIGTERM"));

// Initiate the MongoDB connection when the server module starts.
connectToMongo();

// Export the HTTP server for scripts and test suites.
module.exports = server;
