const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getMessaging } = require("firebase-admin/messaging");
const path = require("path");

if (getApps().length === 0) {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)
    : require(path.join(__dirname, "../../serviceAccountKey.json"));

  if (serviceAccount.private_key) {
    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");
  }

  initializeApp({
    credential: cert(serviceAccount),
  });
}

const adminAuth = getAuth();
const adminMessaging = getMessaging();

module.exports = { adminAuth, adminMessaging };