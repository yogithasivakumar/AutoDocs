// server/routes/repo.js
const express = require("express");
const jwt = require("jsonwebtoken");
const fetch = require("node-fetch");
const Repo = require("../models/Repo");

const router = express.Router();

/**
 * Middleware to extract userId from JWT
 */
function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

/**
 * ADD REPOSITORY + VALIDATE GITHUB TOKEN
 */
router.post("/addRepo", authMiddleware, async (req, res) => {
  try {
    const { owner, repoName, token } = req.body;

    // Basic validation
    if (!owner || !repoName || !token) {
      return res.status(400).json({ message: "Missing fields" });
    }

    console.log("\n===============================");
    console.log("🔍 VALIDATING GitHub REPO ACCESS");
    console.log("Owner:", owner);
    console.log("Repo:", repoName);
    console.log("PAT starts with:", token.substring(0, 4) + "****");
    console.log("===============================\n");

    // GitHub API request
    const ghRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}`, {
      headers: {
        Authorization: `token ${token}`, // ✔ Works for both Fine-grained and Classic PAT
        Accept: "application/vnd.github+json",
        "User-Agent": "AutoDocs-App",
      },
    });

    console.log("🔎 GitHub API Status:", ghRes.status);

    const responseText = await ghRes.text();
    console.log("🔎 GitHub API Response:", responseText);

    // If request failed, show proper reason
    if (!ghRes.ok) {
      if (ghRes.status === 401) {
        return res.status(400).json({ message: "Invalid GitHub token (401 Unauthorized)" });
      }
      if (ghRes.status === 404) {
        return res.status(400).json({ message: "Repository not found (404)" });
      }
      if (ghRes.status === 403) {
        return res.status(400).json({
          message:
            "Token lacks permission. Enable: repo, repo:read, admin:repo_hook",
        });
      }

      return res.status(400).json({ message: "GitHub API error", details: responseText });
    }

    const repoInfo = JSON.parse(responseText);

    // Save repo
    const repo = new Repo({
      owner,
      repoName,
      token,
      userId: req.userId,
      fullName: repoInfo.full_name,
      url: repoInfo.html_url,
    });

    await repo.save();

    res.json({
      message: "Repository connected successfully",
      repo,
    });
  } catch (err) {
    console.error("❌ Repo Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
