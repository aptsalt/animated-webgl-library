// Checks that every local file referenced by an HTML page exists. No dependencies.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

// Known gap: this folder is linked from core-files/index.html but has no index page.
const KNOWN_MISSING_INDEX = new Set(["core-files/human-figure/aesthetic"]);

const pages = execFileSync("git", ["ls-files", "*.html"], { encoding: "utf8" })
  .split("\n")
  .filter(Boolean);

const patterns = [
  /\b(?:href|src)\s*=\s*"([^"]*)"/g,
  /\b(?:href|src)\s*=\s*'([^']*)'/g,
  // file names listed in gallery scripts, e.g. { file: 'ink-flow.html' }
  /['"]([\w./-]+\.html)['"]/g,
];

const broken = new Set();
let checked = 0;

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const pattern of patterns) {
    for (const [, raw] of html.matchAll(pattern)) {
      const url = raw.split(/[?#]/)[0];
      if (!url || url.includes("${") || /^([a-z]+:|\/\/)/i.test(url)) continue;

      let target = path.normalize(path.join(path.dirname(page), url)).replace(/\/$/, "");
      if (existsSync(target) && statSync(target).isDirectory()) {
        if (KNOWN_MISSING_INDEX.has(target)) continue;
        target = path.join(target, "index.html");
      }
      checked += 1;
      if (!existsSync(target)) broken.add(`${page}: ${raw}`);
    }
  }
}

console.log(`Checked ${checked} local references in ${pages.length} pages.`);
if (broken.size > 0) {
  console.error(`Broken references:\n${[...broken].join("\n")}`);
  process.exit(1);
}
