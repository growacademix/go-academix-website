import fs from "fs";
import path from "path";
import type { Plugin } from "vite";

const SITE = "https://goacademix.com";

// Application pages belong on app.goacademix.com, never in this site's sitemap.
export function isMarketingPath(route: string) {
  return route.startsWith("/") && route !== "/login" && !route.startsWith("/login/") && route !== "/s" && !route.startsWith("/s/") && !route.includes(":") && !route.includes("*");
}

// Regenerates public/sitemap.xml from the routes in src/App.tsx and the posts in src/data/blogPosts.ts.
export function generateSitemap(root: string) {
  const app = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
  const posts = fs.readFileSync(path.join(root, "src/data/blogPosts.ts"), "utf8");
  const routes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
    .map((m) => m[1])
    .filter(isMarketingPath);
  const entries: string[] = routes.map((p) => {
    const pri = p === "/" ? "1.0" : p === "/blog" ? "0.9" : "0.7";
    return `  <url>\n    <loc>${SITE}${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  });
  for (const m of posts.matchAll(/slug:\s*"([^"]+)"[\s\S]*?date:\s*"([^"]+)"/g)) {
    entries.push(`  <url>\n    <loc>${SITE}/blog/${m[1]}</loc>\n    <lastmod>${m[2]}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
  const out = path.join(root, "public/sitemap.xml");
  if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== xml) fs.writeFileSync(out, xml);
}

export function sitemapPlugin(): Plugin {
  let root = process.cwd();
  return {
    name: "auto-sitemap",
    configResolved(c) { root = c.root; },
    buildStart() { generateSitemap(root); },
    handleHotUpdate({ file }) {
      if (file.endsWith("src/App.tsx") || file.endsWith("src/data/blogPosts.ts")) generateSitemap(root);
    },
  };
}
