// server/analyzer/runAnalyzer.js
const simpleGit = require("simple-git");
const path = require("path");
const fs = require("fs");

const { extractEndpoints } = require("./extractEndpoints");
const { extractCommits } = require("./extractCommits");
const { extractFileTree } = require("./extractFileTree");

/**
 * Runs repository analysis:
 * - Clone repo
 * - Extract endpoints
 * - Extract commit history
 * - Extract file structure
 * 
 * GPT will generate the README — NOT this file.
 */
async function analyzeRepository(repo) {
  const repoId = repo._id.toString();
  const repoUrl = `https://github.com/${repo.owner}/${repo.repoName}.git`;

  const clonePath = path.join(__dirname, "repos", repoId);

  console.log("📁 Clone target:", clonePath);

  // Remove old clone if exists
  if (fs.existsSync(clonePath)) {
    console.log("♻️ Removing old clone...");
    fs.rmSync(clonePath, { recursive: true, force: true });
  }

  const git = simpleGit();

  console.log("📥 Cloning repo:", repoUrl);
  await git.clone(repoUrl, clonePath);

  console.log("🔍 Extracting endpoints...");
  const endpoints = await extractEndpoints(clonePath);

  console.log("📘 Extracting commits...");
  const commits = await extractCommits(clonePath);

  console.log("📂 Extracting file structure...");
  const fileTree = extractFileTree(clonePath);

  console.log("✅ Analyzer completed");

  // IMPORTANT: Do NOT generate README here anymore
  return {
    repoName: repo.repoName,
    owner: repo.owner,
    clonePath,
    endpoints,
    commits,
    fileTree
  };
}

module.exports = { analyzeRepository };
