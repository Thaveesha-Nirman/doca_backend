// Import the Mongoose library
const mongoose = require("mongoose");
// Define the conversation schema
const conversationSchema = new mongoose.Schema(
  {
    // Store the two participants in the conversation

    participants: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length === 2,
        message: "A conversation must have exactly 2 participants.",
      },
    },
    // Ensure each conversation has a unique participant key
    participantsKey: { type: String, required: true, unique: true, index: true },
    // Store the latest message and sender information
    lastMessageText: { type: String, default: "" },
    lastSenderUid: { type: String, default: null },
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversation", conversationSchema);
