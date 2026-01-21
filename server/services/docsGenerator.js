// server/services/docsGenerator.js
const Repo = require("../models/Repo");
const { analyzeRepository } = require("../analyzer/runAnalyzer");
const { commitReadmeToGithub } = require("../utils/commitReadmeToGithub");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { logActivity } = require("../utils/activityLogger");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function generateDocsForRepo(repo) {
  try {
    logActivity({
      type: "DOC_GENERATION",
      repoId: repo._id,
      message: "Starting automatic documentation generation",
    });

    // 1️⃣ Analyze repository
    const { endpoints, commits, fileTree } = await analyzeRepository(repo);

    // 2️⃣ Build DYNAMIC prompt (same logic you already use)
    const prompt = `
You are AutoDocs — an AI documentation generator.

Infer how THIS project works and generate a dynamic README.md.

Use:
- API endpoints
- File structure
- Commit history

Rules:
- No generic templates
- Mermaid must be GitHub-safe
- Architecture and workflow must be inferred

Data:
API Endpoints:
${endpoints.map(e => `${e.method} ${e.path}`).join("\n")}

Commits:
${commits.slice(0,5).map(c => c.message).join("\n")}

File Structure:
${fileTree.join("\n")}

Generate ONLY README.md markdown.
`;

    // 3️⃣ Gemini call
    const result = await model.generateContent(prompt);
    const markdown = result.response.text();

    if (!markdown) throw new Error("Empty README from Gemini");

    // 4️⃣ Commit README back to GitHub
    await commitReadmeToGithub({
      owner: repo.owner,
      repoName: repo.repoName,
      token: repo.token,
      content: markdown,
      commitMessage: "docs: auto-update README by AutoDocs", 
    });

    logActivity({
      type: "DOC_GENERATION",
      repoId: repo._id,
      status: "success",
      message: "Documentation auto-updated successfully",
    });

    return true;
  } catch (err) {
    logActivity({
      type: "ERROR",
      repoId: repo._id,
      status: "error",
      message: "Auto documentation generation failed",
      metadata: { error: err.message },
    });

    throw err;
  }
}

module.exports = { generateDocsForRepo };
