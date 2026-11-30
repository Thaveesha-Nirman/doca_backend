// Import the custom API error class used for structured HTTP errors.
const ApiError = require("../utils/apiError");

// Create a 404 response by forwarding a structured route-not-found error.
function notFoundHandler(req, res, next) {
  // Add request method and original URL details to the 404 error.
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// Centralize handling and formatting of all application errors.
function errorHandler(error, req, res, next) {
  // If headers were already sent, defer the error to Express.
  if (res.headersSent) {
    // Forward an in-progress response error to the next handler.
    return next(error);
  }

  // Read an HTTP status from either supported error property.
  const suppliedStatus = error.statusCode || error.status;
  // Accept only valid HTTP status codes from 400 through 599.
  const statusCode =
    Number.isInteger(suppliedStatus) && suppliedStatus >= 400 && suppliedStatus <= 599
      ? suppliedStatus
      : 500;
  // Choose a safe client-facing message based on error type and status.
  const message =
    error.type === "entity.parse.failed"
      ? "Request body contains invalid JSON."
      : statusCode === 500
        ? "Internal server error"
        : error.message;

  // Log unexpected server errors for debugging and monitoring.
  if (statusCode === 500) {
    console.error(error);
  }

  // Send a consistent JSON error response with status and message.
  res.status(statusCode).json({
    status: "error",
    message,
  });
}

// Export both middleware functions for use in the Express app.
module.exports = { errorHandler, notFoundHandler };
