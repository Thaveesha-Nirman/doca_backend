// Import Mongoose for MongoDB access and schema management.
const mongoose = require("mongoose");

// Require explicit query fields instead of allowing deprecated unsafe behavior.
mongoose.set("strictQuery", true);

// Define an async helper that connects Mongoose to MongoDB.
async function connectDatabase(uri) {
  // Check that a database URI was supplied before attempting a connection.
  if (!uri) {
    // Throw a configuration error when MONGODB_URI is missing.
    throw new Error("MONGODB_URI is required in the .env file.");
  }

  // Connect using a five-second server-selection timeout.
  return mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });
}

// Define an async helper that cleanly disconnects Mongoose.
async function disconnectDatabase() {
  // Disconnect only when Mongoose is not already disconnected.
  if (mongoose.connection.readyState !== 0) {
    // Close active MongoDB connections.
    await mongoose.disconnect();
  }
}

// Export the database connection helpers for use by the server.
module.exports = { connectDatabase, disconnectDatabase };
