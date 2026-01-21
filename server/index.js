// server/index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const githubWebhook = require("./routes/githubWebhook");
const githubOAuth = require("./routes/githubOAuth");
const githubConnect = require("./routes/githubConnect");
const repoRoutes = require("./routes/repo");
const analyzerRoutes = require("./routes/analyzer");
const docsRoutes = require("./routes/docs");
const activityRoutes = require("./routes/activity");

const app = express();

// 1️⃣ GitHub webhook needs RAW body
app.use("/webhooks/github", express.raw({ type: "*/*" }));

// 2️⃣ Normal middleware
app.use(express.json());
app.use(cors());

// 3️⃣ API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/repo", repoRoutes);
app.use("/api/github", githubOAuth);
app.use("/api/github", githubConnect);
app.use("/api/analyzer", analyzerRoutes);
app.use("/api/docs", docsRoutes);
app.use("/api/activity", activityRoutes);

// 4️⃣ Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

// 5️⃣ DB + Server start
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("MongoDB Error:", err));
