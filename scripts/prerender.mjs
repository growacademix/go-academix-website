import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverBundle = path.join(root, ".prerender", "entry-server.js");
const MAX_PRERENDER_PAGES = 100;
const SITE_ORIGIN = "https://goacademix.com";

function isPublicMarketingPath(pathname) {
  return pathname.startsWith("/")
    && pathname !== "/login"
    && !pathname.startsWith("/login/")
    && pathname !== "/s"
    && !pathname.startsWith("/s/")
    && !pathname.includes(":")
    && !pathname.includes("*")
    && !pathname.includes("..")
    && !pathname.includes("\\");
}

try {
  const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => {
    const url = new URL(match[1]);
    if (url.origin !== SITE_ORIGIN) throw new Error(`Unexpected sitemap origin: ${url.origin}`);
    return url.pathname;
  }).filter(isPublicMarketingPath);

  if (paths.length === 0) throw new Error("No public pages found to pre-render");
  if (paths.length > MAX_PRERENDER_PAGES) {
    throw new Error(`Pre-render cap exceeded: ${paths.length} pages > ${MAX_PRERENDER_PAGES}`);
  }
  if (new Set(paths).size !== paths.length) throw new Error("Duplicate public paths in sitemap");

  const { render } = await import(pathToFileURL(serverBundle).href);

  for (const pathname of paths) {
    const appHtml = render(pathname);
    if (!appHtml.trim()) throw new Error(`Empty pre-rendered content for ${pathname}`);

    const html = template.replace('<div id="root"></div>', () => `<div id="root" data-prerender-path="${pathname}">${appHtml}</div>`);
    const output = pathname === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, pathname.slice(1), "index.html");

    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, html);
  }

  console.log(`Pre-rendered ${paths.length} public marketing pages (cap ${MAX_PRERENDER_PAGES}).`);
} finally {
  fs.rmSync(path.join(root, ".prerender"), { recursive: true, force: true });
}
