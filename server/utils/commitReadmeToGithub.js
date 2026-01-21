const fetch = require("node-fetch");

async function commitReadmeToGithub({ owner, repoName, token, content }) {
  const apiUrl = `https://api.github.com/repos/${owner}/${repoName}/contents/README.md`;

  // Check if README already exists (to get SHA)
  const existing = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": "AutoDocs",
    },
  });

  let sha = null;
  if (existing.ok) {
    const data = await existing.json();
    sha = data.sha;
  }

  const response = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "AutoDocs",
    },
    body: JSON.stringify({
      message: "docs: auto-generate README using AutoDocs",
      content: Buffer.from(content).toString("base64"),
      sha, // include only if file exists
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`GitHub commit failed: ${err}`);
  }

  return await response.json();
}

module.exports = { commitReadmeToGithub };
