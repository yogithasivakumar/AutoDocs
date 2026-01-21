// server/models/ActivityLog.js
const mongoose = require("mongoose");

const ActivityLogSchema = new mongoose.Schema(
  {
    // Machine-readable type
    type: {
      type: String,
      required: true,
      enum: [
        "GITHUB_EVENT",
        "ANALYZER",
        "DOC_GENERATION",
        "GITHUB_COMMIT",
        "ERROR",
        "INFO",
      ],
    },

    // Human-readable message
    message: {
      type: String,
      required: true,
    },

    // Which repo this log belongs to
    repoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repo",
      default: null,
    },

    // success | error | info
    status: {
      type: String,
      enum: ["success", "error", "info"],
      default: "info",
    },

    // Extra context (commit hash, file list, stack trace, etc.)
    metadata: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

module.exports = mongoose.model("ActivityLog", ActivityLogSchema);
