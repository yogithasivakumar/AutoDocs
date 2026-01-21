// server/routes/githubOAuth.js
const express = require("express");
const router = express.Router();

const CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
const FRONTEND_URL = "http://localhost:8080";

// 1️⃣ Start OAuth
router.get("/login", (req, res) => {
  const redirectURL =
    `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}` +
    `&scope=repo,user%20admin:repo_hook`;

  res.redirect(redirectURL);
});

// 2️⃣ Callback
router.get("/callback", async (req, res) => {
  try {
    const code = req.query.code;

    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          code,
        }),
      }
    );

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      return res.send("Failed to get access token");
    }

    const userRes = await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const githubUser = await userRes.json();

    const redirect = `${FRONTEND_URL}/dashboard?github_token=${accessToken}&username=${githubUser.login}`;

    res.redirect(redirect);
  } catch (err) {
    console.log("OAuth Error:", err);
    res.status(500).send("OAuth failed");
  }
});

module.exports = router;
