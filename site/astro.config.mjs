// @ts-check
import { defineConfig } from 'astro/config';
// Build-time env vars (no @types/node in this project).
const env = /** @type {any} */ (globalThis).process.env;

// https://astro.build/config
export default defineConfig({
  // GitHub Pages serves the site from /Portfolio-/ (set by .github/workflows/pages.yml); locally it's "/".
  site: env.SITE_URL,
  base: env.BASE_PATH ?? '/',
  // Keeps the dev toolbar out of screenshots (scripts/shoot.mjs).
  devToolbar: { enabled: false },
});
