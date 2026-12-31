const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".sql": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

function safeFile(rel) {
  const normalized = path.normalize(path.join(root, rel));
  if (!normalized.startsWith(root)) return null;
  if (fs.existsSync(normalized) && fs.statSync(normalized).isFile()) return normalized;
  return null;
}

function resolveFile(rel) {
  return (
    safeFile(rel) ||
    safeFile(path.join("pages", rel)) ||
    safeFile(path.join("js", rel)) ||
    safeFile(path.join("assets", rel))
  );
}

http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/") {
    res.writeHead(302, { Location: "/pages/office-login-preview.html" });
    res.end();
    return;
  }
  const rel = urlPath.replace(/^\/+/, "");
  const file = resolveFile(rel);
  if (!file) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    const ext = path.extname(file);
    const cache = ext === ".png" || ext === ".woff2" || ext === ".jpg"
      ? "public, max-age=86400"
      : "no-store";
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": cache,
    });
    res.end(data);
  });
}).listen(8766, "127.0.0.1", () => {
  console.log("Office: http://127.0.0.1:8766/");
  console.log("App:    http://127.0.0.1:8766/app/login.html");
  console.log("Demo:   http://127.0.0.1:8766/demo.html");
});
