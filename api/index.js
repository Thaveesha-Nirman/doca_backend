const mongoose = require("mongoose");
require("dotenv").config();

const app = require("../src/app");
const { connectDatabase } = require("../src/config/database");

let connectionPromise = null;

async function ensureDatabaseConnected() {
  if (mongoose.connection.readyState === 1) return;
  if (!connectionPromise) {
    connectionPromise = connectDatabase(process.env.MONGODB_URI).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  await connectionPromise;
}

module.exports = async (req, res) => {
  try {
    await ensureDatabaseConnected();
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
  return app(req, res);
};
