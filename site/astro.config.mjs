// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Keeps the dev toolbar out of screenshots (scripts/shoot.mjs).
  devToolbar: { enabled: false },
});
