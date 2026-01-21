// server/routes/analyzer.js
const express = require("express");
const Repo = require("../models/Repo");
const { analyzeRepository } = require("../analyzer/runAnalyzer");

const router = express.Router();

// POST /api/analyzer/analyze
router.post("/analyze", async (req, res) => {
  try {
    const { repoId } = req.body;
    if (!repoId) return res.status(400).json({ message: "repoId required" });

    const repo = await Repo.findById(repoId);
    if (!repo) return res.status(404).json({ message: "Repo not found" });

    console.log("🚀 Running analyzer for:", `${repo.owner}/${repo.repoName}`);

    const { endpoints, commits, fileTree } = await analyzeRepository(repo);

    res.json({
      message: "Analysis completed",
      endpoints,
      commits,
      fileTree,
    });
  } catch (err) {
    console.error("Analyzer Error:", err);
    res.status(500).json({ message: "Analyzer failed", error: err.message });
  }
});

module.exports = router;
