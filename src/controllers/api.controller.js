// Handle requests for API information
function getApiInfo(req, res) {
  // Return the API name, version, and available endpoints
  res.json({
    service: "DOCA API",
    version: "v1",
    endpoints: {
      health: "/api/v1/health",
      conditions: "/api/v1/conditions",
      conditionDetails: "/api/v1/conditions/:slug",
      conditionSearch: "/api/v1/conditions/search?q=itchy+rash",
    },
  });
}
// Export the API information controller
module.exports = { getApiInfo };
