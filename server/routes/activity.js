// server/routes/activity.js
const express = require("express");
const jwt = require("jsonwebtoken");
const ActivityLog = require("../models/ActivityLog");

const router = express.Router();

/**
 * Auth middleware (same logic as repo.js)
 */
function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

/**
 * GET /api/activity
 * Fetch all activity logs for logged-in user
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const logs = await ActivityLog.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ logs });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch activity logs" });
  }
});

/**
 * GET /api/activity/:repoId
 * Fetch activity logs for a specific repo
 */
router.get("/:repoId", authMiddleware, async (req, res) => {
  try {
    const logs = await ActivityLog.find({ repoId: req.params.repoId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ logs });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch repo activity logs" });
  }
});

module.exports = router;
