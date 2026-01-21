// server/utils/activityLogger.js
const ActivityLog = require("../models/ActivityLog");

/**
 * Centralized activity logger
 * This should NEVER crash the app
 */
async function logActivity({
  type,
  message,
  repoId = null,
  status = "info",
  metadata = {},
}) {
  try {
    await ActivityLog.create({
      type,
      message,
      repoId,
      status,
      metadata,
    });

    // Optional console visibility (useful during dev)
    console.log(
      `📝 ActivityLog [${type}] [${status}]`,
      message
    );
  } catch (err) {
    // Logging must never break the main flow
    console.error(
      "⚠️ Failed to write activity log:",
      err.message
    );
  }
}

module.exports = { logActivity };
