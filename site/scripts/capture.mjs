// Captures a reference website the owner linked, so agents can look at it.
// Full-page screenshots at desktop (1440px) and phone (390px) width, plus the page's
// main colours and fonts as text.
//
// Usage (from site/):  npm run capture -- <name> <url>
//   npm run capture -- ref-01 https://example.com
// Output: <repo>/references/captures/<name>/{desktop.png, mobile.png, styles.json}
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { execSync } from "node:child_process";
// Main repo root, even when run inside a worktree (.worktrees/<id>), so every agent's files land in one place.
const repoRoot = (() => {
  try {
    return dirname(execSync("git rev-parse --path-format=absolute --git-common-dir", { cwd: import.meta.dirname }).toString().trim());
  } catch {
    return resolve(import.meta.dirname, "../..");
  }
})();

const [name, url] = process.argv.slice(2);
if (!name || !url) {
  console.error("usage: npm run capture -- <name> <url>");
  process.exit(1);
}
const out = resolve(repoRoot, "references/captures", name);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const shots = { desktop: [1440, 900], mobile: [390, 844] };
let styles;
for (const [label, [width, height]] of Object.entries(shots)) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  // Scroll through once so lazy-loaded images and scroll animations appear.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: resolve(out, `${label}.png`), fullPage: true });
  if (label === "desktop") {
    styles = await page.evaluate(() => {
      const count = (map, key) => key && map.set(key, (map.get(key) ?? 0) + 1);
      const colors = new Map(), backgrounds = new Map(), fonts = new Map(), sizes = new Map();
      for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el);
        if (!el.textContent?.trim()) continue;
        count(colors, s.color);
        if (s.backgroundColor !== "rgba(0, 0, 0, 0)") count(backgrounds, s.backgroundColor);
        count(fonts, s.fontFamily);
        count(sizes, s.fontSize);
      }
      const top = (m, n = 8) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => ({ value: v, count: c }));
      const h1 = document.querySelector("h1");
      return {
        title: document.title,
        textColors: top(colors),
        backgrounds: top(backgrounds),
        fonts: top(fonts, 5),
        fontSizes: top(sizes, 10),
        h1: h1 ? { text: h1.textContent.trim().slice(0, 80), font: getComputedStyle(h1).font } : null,
      };
    });
  }
  await page.close();
}
await browser.close();
writeFileSync(resolve(out, "styles.json"), JSON.stringify({ url, capturedAt: new Date().toISOString(), ...styles }, null, 2));
console.log(`captured ${url} -> ${out}`);
