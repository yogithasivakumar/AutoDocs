const fs = require("fs");
const path = require("path");

// FILE EXTENSIONS TO SCAN
const VALID_EXTENSIONS = [".js", ".jsx", ".ts", ".tsx"];

/**
 * Recursively list all files in a directory
 */
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }

  return arrayOfFiles;
}

/**
 * Extract endpoints from a file's text
 */
function extractFromFile(content) {
  const endpoints = [];

  // Matches: app.get("/users")
  const appRouteRegex = /(app|server)\.(get|post|put|delete|patch)\(["'`](.*?)["'`]/g;

  // Matches: router.get("/login")
  const routerRegex = /router\.(get|post|put|delete|patch)\(["'`](.*?)["'`]/g;

  // Matches: router.route("/x").post(...)
  const routeChainRegex = /router\.route\(["'`](.*?)["'`]\)\.(get|post|put|delete|patch)/g;

  let match;

  while ((match = appRouteRegex.exec(content)) !== null) {
    endpoints.push({
      method: match[2].toUpperCase(),
      path: match[3],
    });
  }

  while ((match = routerRegex.exec(content)) !== null) {
    endpoints.push({
      method: match[1].toUpperCase(),
      path: match[2],
    });
  }

  while ((match = routeChainRegex.exec(content)) !== null) {
    endpoints.push({
      method: match[2].toUpperCase(),
      path: match[1],
    });
  }

  return endpoints;
}

/**
 * Main function: scan directory & extract routes
 */
async function extractEndpoints(repoPath) {
  const files = getAllFiles(repoPath);
  const endpoints = [];

  for (const file of files) {
    const ext = path.extname(file);

    if (!VALID_EXTENSIONS.includes(ext)) continue;

    const content = fs.readFileSync(file, "utf8");

    const fileEndpoints = extractFromFile(content);

    fileEndpoints.forEach((e) =>
      endpoints.push({
        file: file.replace(repoPath, ""),
        method: e.method,
        path: e.path,
      })
    );
  }

  return endpoints;
}

module.exports = { extractEndpoints };
