// Parse and validate the application port value.
function parsePort(value) {
  // Use 5000 as the default when no port is configured.
  const port = Number(value ?? 5000);

  // Reject values that are not valid integer port numbers.
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    // Explain the expected port format in a configuration error.
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  // Return the validated numeric port.
  return port;
}

// Parse and validate the network host value.
function parseHost(value) {
  // Default to all interfaces and remove surrounding whitespace.
  const host = String(value || "0.0.0.0").trim();

  // Reject an explicitly empty host value.
  if (!host) {
    // Explain that HOST cannot be blank.
    throw new Error("HOST cannot be empty.");
  }

  // Return the normalized host string.
  return host;
}

// Build the complete server configuration from environment variables.
function getServerConfig(env = process.env) {
  // Convert and return each server setting in a structured object.
  return {
    port: parsePort(env.PORT),
    host: parseHost(env.HOST),
    mongodbUri: env.MONGODB_URI,
  };
}

// Export configuration helpers for server startup and testing.
module.exports = { getServerConfig, parseHost, parsePort };
