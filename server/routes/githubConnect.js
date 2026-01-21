// server/routes/githubConnect.js
const express = require("express");
const router = express.Router();
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));

router.post("/connect", async (req, res) => {
  try {
    const { owner, repoName, pat } = req.body;

    if (!owner || !repoName || !pat) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const repoUrl = `https://api.github.com/repos/${owner}/${repoName}`;

    // Try to fetch repo using PAT
    const response = await fetch(repoUrl, {
      headers: {
        Authorization: `token ${pat}`,
        "User-Agent": "AutoDocs",
        Accept: "application/vnd.github+json"
      }
    });

    if (!response.ok) {
      return res.status(404).json({
        message: "Repository not found or token invalid"
      });
    }

    const repoData = await response.json();

    return res.json({
      success: true,
      repo: {
        owner,
        repoName,
        private: repoData.private
      }
    });

  } catch (err) {
    console.error("Repo connect error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
