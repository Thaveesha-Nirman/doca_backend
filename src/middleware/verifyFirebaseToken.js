// Import the initialized Firebase Authentication service.
const { adminAuth } = require("../config/firebaseAdmin");

// Verify a Firebase bearer token before allowing protected route access.
async function verifyFirebaseToken(req, res, next) {
  // Read the Authorization header from the incoming request.
  const authHeader = req.headers.authorization;

  // Reject requests with no header or without the Bearer scheme.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    // Return an unauthorized response for a missing Firebase token.
    return res.status(401).json({ message: "Missing Firebase token" });
  }

  // Extract the token text after the Bearer scheme.
  const token = authHeader.split(" ")[1];

  // Verify the token and convert it into a decoded Firebase identity.
  try {
    // Ask Firebase Authentication to validate the token.
    const decoded = await adminAuth.verifyIdToken(token);
    // Store the decoded Firebase UID on the request for downstream handlers.
    req.firebaseUid = decoded.uid;
    // Continue to the next middleware or route handler.
    next();
  } catch (err) {
    // Reject invalid, malformed, or expired Firebase tokens.
    return res.status(401).json({ message: "Invalid or expired Firebase token" });
  }
}

// Export the middleware for use in protected route definitions.
module.exports = verifyFirebaseToken;