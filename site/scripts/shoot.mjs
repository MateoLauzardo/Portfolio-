// Screenshots of the site's own pages: light + dark, at 1440px, 768px and 390px.
//
// Usage (from site/, with `npm run dev` running):
//   npm run shoot -- <set-name> [route ...]
//   npm run shoot -- before-T3 home projects      ("home" = the / page)
// Output: <repo>/.screenshots/<set-name>/<route>-<theme>-<width>.png  (git-ignored)
// Flags "SCROLLS SIDEWAYS" when a page is wider than the viewport.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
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

const BASE = process.env.DEV_URL ?? "http://localhost:4321";
const THEME_KEY = "theme"; // localStorage key read by src/layouts/Base.astro
const [setName, ...routeArgs] = process.argv.slice(2);
if (!setName) {
  console.error("usage: npm run shoot -- <set-name> [route ...]");
  process.exit(1);
}
const routes = routeArgs.length ? routeArgs : ["home"];
const sizes = [
  [1440, 900],
  [768, 1024],
  [390, 844],
];
const out = resolve(repoRoot, ".screenshots", setName);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
let problems = 0;
for (const theme of ["light", "dark"]) {
  for (const [width, height] of sizes) {
    const context = await browser.newContext({ viewport: { width, height } });
    await context.addInitScript(([k, v]) => localStorage.setItem(k, v), [THEME_KEY, theme]);
    const page = await context.newPage();
    for (const route of routes) {
      // "home" means "/" (Git Bash rewrites a bare "/" argument into a Windows path).
      const path = route === "home" ? "/" : route.startsWith("/") ? route : `/${route}`;
      await page.goto(BASE + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(800); // let animations settle
      const name = path.replace(/[^a-zA-Z0-9-]+/g, "_").replace(/^_+|_+$/g, "") || "home";
      const file = resolve(out, `${name}-${theme}-${width}.png`);
      await page.screenshot({ path: file, fullPage: true });
      const wide = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      if (wide) problems++;
      console.log(file, wide ? "SCROLLS SIDEWAYS" : "ok");
    }
    await context.close();
  }
}
await browser.close();
process.exit(problems ? 2 : 0);
