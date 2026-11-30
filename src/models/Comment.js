// Import the Mongoose library
const mongoose = require("mongoose");
// Define the schema for comments
const commentSchema = new mongoose.Schema(
  { 
    // Reference to the post that this comment belongs to
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
    //reference to the parent comment(used for replies)
    parentCommentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
      index: true,
    },
    authorUid: { type: String, required: true, index: true },
    alias: { type: String, required: true, trim: true },
    avatarId: { type: String, default: "avatar_01" },
    body: { type: String, required: true, trim: true, maxlength: 1000 },
    upvotedBy: { type: [String], default: [] },
    downvotedBy: { type: [String], default: [] },
    reactions: {
      helpful: { type: [String], default: [] },
      heart: { type: [String], default: [] },
      care: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Comment", commentSchema); 
