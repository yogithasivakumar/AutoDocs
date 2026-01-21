const mongoose = require("mongoose");

const RepoSchema = new mongoose.Schema({
  owner: String,
  repoName: String,
  token: String, // optional: encrypt later
  userId: String,
});

module.exports = mongoose.model("Repo", RepoSchema);
