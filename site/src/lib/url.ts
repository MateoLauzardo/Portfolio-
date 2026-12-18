// Public files (site/public/) served under the site's base path: "/" locally, "/Portfolio-/" on GitHub Pages.
const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const asset = (path: string) => base + path.replace(/^\//, "");
