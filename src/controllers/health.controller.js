// Import Mongoose so the health endpoint can read database connection state.
const mongoose = require("mongoose");

// Map Mongoose's numeric connection states to readable labels.
const databaseStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

// Handle GET requests that report API and database health.
function getHealth(req, res) {
  // Convert the current numeric Mongoose state into a readable status.
  const database = databaseStates[mongoose.connection.readyState] || "unknown";
  // Mark the service healthy only when MongoDB is connected.
  const healthy = database === "connected";

  // Send 200 for healthy or 503 for degraded service status.
  res.status(healthy ? 200 : 503).json({
    // Report overall service availability.
    status: healthy ? "ok" : "degraded",
    // Identify the API service in the response.
    service: "DOCA API",
    // Identify the API route version.
    version: "v1",
    // Include the readable database connection state.
    database,
    // Calculate process uptime in whole seconds.
    uptimeSeconds: Math.floor(process.uptime()),
    // Include an ISO timestamp showing when health was evaluated.
    timestamp: new Date().toISOString(),
  });
}

// Export the health handler for route registration.
module.exports = { getHealth };
