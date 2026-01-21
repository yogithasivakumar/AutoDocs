// server/analyzer/extractCommits.js
const simpleGit = require("simple-git");

/**
 * Extract commit history + changed files from a cloned repository.
 */
async function extractCommits(repoPath) {
  const git = simpleGit(repoPath);

  console.log("📘 Reading commit history...");

  // Get commit hashes with metadata
  const commitLogs = await git.log({
    format: {
      hash: "%H",
      author: "%an",
      date: "%ad",
      message: "%s",
    },
  });

  const commits = [];

  for (const commit of commitLogs.all) {
    // Get file changes for each commit
    const diff = await git.show([
      "--name-status",
      commit.hash,
    ]);

    const changed = diff
      .split("\n")
      .filter((line) => line.trim() !== "" && /^[AMD]/.test(line.trim()))
      .map((line) => {
        const [status, file] = line.trim().split(/\s+/);
        return { status, file };
      });

    commits.push({
      hash: commit.hash,
      author: commit.author,
      date: commit.date,
      message: commit.message,
      changedFiles: changed,
    });
  }

  console.log(`✅ Extracted ${commits.length} commits`);
  return commits;
}

module.exports = { extractCommits };
