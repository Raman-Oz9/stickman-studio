#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.dirname(fileURLToPath(import.meta.url));
const planPath = path.resolve(root, process.argv[2] || "director-proof-plan.json");
const outDir = path.resolve(root, process.argv[3] || "director-proof");
if (!fs.existsSync(planPath)) throw new Error("Storyboard plan not found: " + planPath);
const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
if (!Array.isArray(plan) || !plan.length) throw new Error("Storyboard plan is empty");
fs.mkdirSync(outDir, { recursive: true });

const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const relative = pathname === "/" ? "studio.html" : pathname.replace(/^\/+/, "");
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end("forbidden"); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404).end("not found"); return; }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(data);
  });
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));
page.on("console", message => { if (message.type() === "error") pageErrors.push(message.text()); });
try {
  await page.addInitScript(data => { window.__PLAN = data; }, plan);
  await page.goto("http://127.0.0.1:" + port + "/studio.html?export=1", { waitUntil: "load" });
  await page.waitForFunction(() => window.__film && window.__still && (!window.__assetsReady || window.__assetsReady()), null, { timeout: 60000 });
  const count = await page.evaluate(() => window.__film.texts.length);
  const indices = [...new Set([0, Math.floor((count - 1) / 2), count - 1])];
  for (const index of indices) {
    for (const fraction of [0.28, 0.68]) {
      await page.evaluate(({ i, u }) => window.__still(i, u), { i: index, u: fraction });
      const file = path.join(outDir, "scene-" + String(index).padStart(3, "0") + "-at-" + String(Math.round(fraction * 100)).padStart(2, "0") + ".jpg");
      await page.screenshot({ path: file, type: "jpeg", quality: 94 });
      const stat = fs.statSync(file);
      if (stat.size < 12000) throw new Error("Suspiciously small proof frame: " + file);
      console.log("Rendered", file, stat.size, "bytes");
    }
  }
  if (pageErrors.length) throw new Error("Browser errors:\n" + pageErrors.join("\n"));
  console.log("2D director proof passed:", indices.length * 2, "frames from", count, "planned scenes");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
