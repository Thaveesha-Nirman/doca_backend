// Import Firebase application, credential, and app lookup helpers.
const { initializeApp, cert, getApps } = require("firebase-admin/app");
// Import the Firebase Authentication service factory.
const { getAuth } = require("firebase-admin/auth");
// Import the Firebase Cloud Messaging service factory.
const { getMessaging } = require("firebase-admin/messaging");
// Import Node's path utility for resolving the credential file.
const path = require("path");

// Initialize Firebase only when no app exists in this process.
if (getApps().length === 0) {
  // Resolve and load the service-account JSON file.
  const serviceAccount = require(path.join(
    __dirname,
    "../../serviceAccountKey.json"
  ));

  // Create the default Firebase app using service-account credentials.
  initializeApp({
    credential: cert(serviceAccount),
  });
}

// Obtain the shared Firebase Authentication service.
const adminAuth = getAuth();
// Obtain the shared Firebase Cloud Messaging service.
const adminMessaging = getMessaging();

// Export authenticated Firebase services for the rest of the backend.
module.exports = { adminAuth, adminMessaging };