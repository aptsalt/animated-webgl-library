// Loads every HTML page in headless Chrome and fails on script errors, missing
// local files, or a Three.js canvas that draws nothing but one flat colour.
// Needs playwright-core and network access (Three.js comes from cdnjs).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { chromium } from "playwright-core";

const types = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png" };
const server = createServer((req, res) => {
  let file = path.join(process.cwd(), decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (file.endsWith(path.sep)) file += "index.html";
  try {
    const body = readFileSync(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const pages = process.argv.length > 2
  ? process.argv.slice(2)
  : execFileSync("git", ["ls-files", "*.html"], { encoding: "utf8" }).split("\n").filter(Boolean);

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

let smallest = { bytes: Infinity, file: "none" };

async function check(file) {
  const context = await browser.newContext({ viewport: { width: 640, height: 400 } });
  const page = await context.newPage();
  const errors = [];
  // Showcase pages embed up to 18 live scenes. Each scene is tested on its own,
  // so stub the frames; check-links.mjs verifies that their files exist.
  await page.route("**/*", (route) => {
    const request = route.request();
    return request.isNavigationRequest() && request.frame() !== page.mainFrame()
      ? route.fulfill({ contentType: "text/html", body: "" })
      : route.continue();
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().endsWith("/favicon.ico")) errors.push(`${r.status()} ${r.url()}`);
  });
  try {
    await page.goto(`${origin}/${file}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(1500);
    if (/new THREE\.WebGLRenderer/.test(readFileSync(file, "utf8"))) {
      // Hide everything but the canvas so page text cannot mask a blank render.
      // A screenshot of a blank page then compresses to a few kilobytes at most.
      await page.addStyleTag({
        content: "html, body { background: #000 !important } body * { visibility: hidden !important } canvas { visibility: visible !important }",
      });
      const canvases = await page.locator("canvas").count();
      const shot = canvases ? await page.screenshot({ timeout: 30000 }) : null;
      if (!shot) errors.push("no canvas");
      else if (shot.length < smallest.bytes) smallest = { bytes: shot.length, file };
      if (shot && shot.length < 3000) errors.push(`blank render (${shot.length} byte screenshot)`);
    }
  } catch (e) {
    errors.push(e.message.split("\n")[0]);
  }
  await context.close();
  return [...new Set(errors)].filter((e) => !/favicon|Failed to load resource/.test(e));
}

const failures = [];
const queue = [...pages];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const errors = await check(file);
      if (errors.length) failures.push(`${file}\n  ${errors.slice(0, 3).join("\n  ")}`);
    }
  }),
);
await browser.close();
server.close();

console.log(`Loaded ${pages.length} pages, ${failures.length} failed.`);
console.log(`Emptiest canvas: ${smallest.file} (${smallest.bytes} byte screenshot).`);
if (failures.length) {
  console.error(failures.sort().join("\n"));
  process.exit(1);
}
