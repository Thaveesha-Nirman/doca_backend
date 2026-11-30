// Import CORS support so browser clients can make cross-origin API requests.
const cors = require("cors");
// Import Express to create and configure the web application.
const express = require("express");

// Load the central API router that contains versioned application routes.
const apiRouter = require("./routes");
// Load routes responsible for authentication operations.
const authRoutes = require("./routes/authRoutes");
// Load routes responsible for post operations.
const postRoutes = require("./routes/postRoutes");
// Load routes responsible for user operations.
const userRoutes = require("./routes/userRoutes");
// Load routes responsible for comment operations.
const commentRoutes = require("./routes/commentRoutes");
// Load routes responsible for inbox operations.
const inboxRoutes = require("./routes/inboxRoutes");
// Load middleware that handles unknown routes and server errors.
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

// Create the Express application instance.
const app = express();

// Hide the default X-Powered-By header to avoid exposing Express details.
app.disable("x-powered-by");
// Enable CORS for incoming cross-origin requests.
app.use(cors());
// Parse incoming JSON bodies and allow payloads up to 15 megabytes.
app.use(express.json({ limit: "15mb" }));
// Mount version 1 of the central API router under /api/v1.
app.use("/api/v1", apiRouter);
// Mount authentication routes under the /api path.
app.use("/api", authRoutes);
// Mount post routes under the /api path.
app.use("/api", postRoutes);
// Mount user routes under the /api path.
app.use("/api", userRoutes);
// Mount comment routes under the /api path.
app.use("/api", commentRoutes);
// Mount inbox routes under the /api path.
app.use("/api", inboxRoutes);
// Pass unmatched routes to the not-found handler.
app.use(notFoundHandler);
// Pass application errors to the centralized error handler.
app.use(errorHandler);

// Export the configured app for use by the server entry point.
module.exports = app;