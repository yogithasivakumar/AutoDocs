// server/routes/githubWebhook.js
const express = require("express");
const crypto = require("crypto");

const Repo = require("../models/Repo");
const { generateDocsForRepo } = require("../services/docsGenerator");
const { logActivity } = require("../utils/activityLogger");

const router = express.Router();
const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET || "default-secret";

/**
 * Verify GitHub HMAC signature
 */
function verifySignature(req, secret) {
  const signatureHeader = req.headers["x-hub-signature-256"];
  if (!signatureHeader) return false;

  const hmac = crypto.createHmac("sha256", secret);
  const digest = "sha256=" + hmac.update(req.body).digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(signatureHeader),
      Buffer.from(digest)
    );
  } catch {
    return false;
  }
}

/**
 * Parse webhook body
 */
function parseWebhookBody(req) {
  const raw = req.body.toString("utf8");

  try {
    return JSON.parse(raw);
  } catch {}

  if (raw.startsWith("payload=")) {
    return JSON.parse(decodeURIComponent(raw.replace("payload=", "")));
  }

  throw new Error("Unsupported webhook body format");
}

router.post("/", async (req, res) => {
  try {
    // 1️⃣ Verify signature
    if (!verifySignature(req, WEBHOOK_SECRET)) {
      console.log("❌ Invalid webhook signature");
      return res.status(401).send("Invalid signature");
    }

    // 2️⃣ Parse payload
    const payload = parseWebhookBody(req);
    const eventType = req.headers["x-github-event"];
    const repoFullName = payload.repository?.full_name;

    console.log("📥 GitHub Event:", eventType);
    console.log("📦 Repository:", repoFullName);

    // 3️⃣ PUSH EVENT
    if (eventType === "push") {
      const commits = payload.commits || [];

      const changedFiles = commits.flatMap(c => [
        ...(c.added || []),
        ...(c.modified || []),
        ...(c.removed || []),
      ]);

      console.log("📂 Changed Files:", changedFiles);

      // 🚫 Guardrail 1 — Ignore README-only commits
      const nonReadmeChanges = changedFiles.filter(
        f => !f.toLowerCase().includes("readme")
      );

      if (nonReadmeChanges.length === 0) {
        console.log("⏭️ Skipping AutoDocs (README-only change)");
        return res.status(200).send("README-only change ignored");
      }

      // 🚫 Guardrail 2 — Ignore AutoDocs commits
      const autoDocsCommit = commits.some(c =>
        c.message.toLowerCase().includes("autodocs")
      );

      if (autoDocsCommit) {
        console.log("⏭️ Skipping AutoDocs (self-generated commit)");
        return res.status(200).send("AutoDocs commit ignored");
      }

      await logActivity({
        type: "GITHUB_EVENT",
        message: `Push detected on ${repoFullName}`,
        metadata: { changedFiles },
      });

      // 🔍 Find repo
      const repo = await Repo.findOne({ fullName: repoFullName });
      if (!repo) {
        console.log("⚠️ Repo not registered in AutoDocs");
        return res.status(200).send("Repo not tracked");
      }

      console.log("🔁 Regenerating docs for:", repoFullName);

      // 🔄 Trigger doc generation (async safe)
      generateDocsForRepo(repo).catch(err =>
        console.error("❌ AutoDocs failed:", err.message)
      );
    }

    // 4️⃣ PR EVENTS (logging only)
    if (eventType === "pull_request") {
      await logActivity({
        type: "GITHUB_EVENT",
        message: `Pull request ${payload.action} on ${repoFullName}`,
        metadata: { prNumber: payload.pull_request.number },
      });
    }

    res.status(200).send("Webhook processed");
  } catch (err) {
    console.error("🚨 Webhook Error:", err);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
