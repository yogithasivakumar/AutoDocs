// server/analyzer/extractFileTree.js
const fs = require("fs");
const path = require("path");

function walk(dir, prefix = "") {
  const items = fs.readdirSync(dir);
  let tree = [];

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const isDir = fs.lstatSync(fullPath).isDirectory();

    const node = `${prefix}${isDir ? "📁" : "📄"} ${item}`;
    tree.push(node);

    if (isDir) {
      tree = tree.concat(walk(fullPath, prefix + "  "));
    }
  }

  return tree;
}

function extractFileTree(repoPath) {
  return walk(repoPath);
}

module.exports = { extractFileTree };
