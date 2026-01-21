// server/services/openaiService.js
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generates README.md using GPT based on analyzer results.
 *
 * @param {Object} repo - MongoDB repo object
 * @param {Object} analysis - { endpoints, commits, fileTree }
 * @returns {string} README markdown
 */
async function generateReadmeFromAnalysis(repo, analysis) {
  const { repoName, owner } = repo;
  const { endpoints, commits, fileTree } = analysis;

  // Build GPT Prompt
  const prompt = `
You are AutoDocs — an AI documentation generator.

Create a **complete README.md** for the repository **${repoName}** by ${owner}.

Make it clean, professional, and fully structured.

FOLLOW THIS EXACT FORMAT:

---

# 1. Overview
Explain what the project likely does based on:
- Detected files
- API endpoints
- Commit history
- Technology usage

---

# 2. Architecture Diagram (Mermaid)

Use this format exactly:

\`\`\`mermaid
flowchart TD
    App[${repoName}] --> UI[Frontend]
    App --> Backend
    Backend --> API
    App --> Assets
\`\`\`

---

# 3. Project Workflow (Detailed Mermaid + Explanation)

Provide:
- A flow diagram
- Step-by-step explanation

---

# 4. API Endpoints
List all detected endpoints:

${endpoints.length === 0 
  ? "_No endpoints found._"
  : endpoints.map(ep => `- **${ep.method} ${ep.path}** (File: ${ep.file})`).join("\n")
}

---

# 5. Recent Commit History (Last 5)

${commits.slice(0, 5).map(c => `- **${c.hash.slice(0,7)}** — ${c.message} (${c.author})`).join("\n")}

---

# 6. File Structure

Provide as a code block:

\`\`\`
${fileTree.join("\n")}
\`\`\`

---

# 7. AutoDocs Signature

“At the end add:  
*This documentation was automatically generated using AutoDocs AI Analyzer.*”

---

Now produce ONLY the README.md output. No explanation.
`;

  // Call OpenAI Chat Completion
  const completion = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4,
  });

  const markdown = completion.choices[0].message.content;
  return markdown;
}

module.exports = { generateReadmeFromAnalysis };
