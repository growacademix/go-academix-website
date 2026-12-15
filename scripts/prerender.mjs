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

// Swap the sitewide head tags for the page's own, so each static file carries its own title, description and canonical.
function applyHead(template, head, pathname) {
  const canonical = `${SITE_ORIGIN}${pathname}`;
  if (!/<title[^>]*>[^<]+<\/title>/.test(head.title)) throw new Error(`Missing page title for ${pathname}`);
  if (!/name="description" content="[^"]+"/.test(head.meta)) throw new Error(`Missing page description for ${pathname}`);
  if (!head.link.includes(`rel="canonical" href="${canonical}"`)) throw new Error(`Missing self-referencing canonical for ${pathname}`);

  let html = template.replace(/[ \t]*<title>[\s\S]*?<\/title>\n?/, "");
  for (const [, key] of head.meta.matchAll(/\b(?:name|property)="([^"]+)"/g)) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    html = html.replace(new RegExp(`[ \\t]*<meta\\s+(?:name|property)="${escaped}"[^>]*>\\n?`, "g"), "");
  }
  html = html.replace(/[ \t]*<link\s+rel="canonical"[^>]*>\n?/g, "");
  const tags = [head.title, head.meta, head.link, head.script].filter(Boolean).join("\n    ");
  return html.replace("</head>", () => `    ${tags}\n  </head>`);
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
    const { html: appHtml, head } = render(pathname);
    if (!appHtml.trim()) throw new Error(`Empty pre-rendered content for ${pathname}`);

    const html = applyHead(template, head, pathname).replace('<div id="root"></div>', () => `<div id="root" data-prerender-path="${pathname}">${appHtml}</div>`);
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
