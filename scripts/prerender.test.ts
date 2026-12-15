import { test, expect } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dir, "..");
const dist = path.join(root, "dist");
const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);

function outputFile(pathname: string) {
  return pathname === "/"
    ? path.join(dist, "index.html")
    : path.join(dist, pathname.slice(1), "index.html");
}

function readRenderedPage(pathname: string) {
  const html = fs.readFileSync(outputFile(pathname), "utf8");
  expect(html).not.toContain('<div id="root"></div>');
  expect(html).toContain(`data-prerender-path="${pathname}"`);
  const match = html.match(/<div id="root" data-prerender-path="[^"]+">([\s\S]*)<\/div>\s*<\/body>/);
  expect(match).not.toBeNull();
  expect(match![1].length).toBeGreaterThan(100);
  return html;
}

test("every sitemap page is pre-rendered within the publish cap", () => {
  expect(paths.length).toBeGreaterThan(0);
  expect(paths.length).toBeLessThanOrEqual(100);
  expect(new Set(paths).size).toBe(paths.length);
  for (const pathname of paths) readRenderedPage(pathname);
  expect(fs.existsSync(path.join(dist, "login", "index.html"))).toBe(false);
  expect(fs.existsSync(path.join(dist, "s"))).toBe(false);
});

test("homepage HTML identifies the business and links to key pages", () => {
  const html = readRenderedPage("/");
  expect(html).toContain("GO ACADEMIX");
  expect(html).toContain("One platform for your whole school.");
  expect(html).toContain('href="/book-demo"');
  expect(html).toContain('href="/privacy"');
  expect(html).toContain('href="/terms"');
  expect(html).toContain('href="mailto:jocelyn@goacademix.com"');
});

test("privacy HTML contains the policy and business contact details", () => {
  const html = readRenderedPage("/privacy");
  expect(html).toContain("GO ACADEMIX Privacy Policy");
  expect(html).toContain("GO ACADEMIX LLC");
  expect(html).toContain("support@goacademix.com");
  expect(html).toContain("Additional information for this marketing website");
});

test("terms HTML contains the supplied terms", () => {
  const html = readRenderedPage("/terms");
  expect(html).toContain("Terms of Use");
  expect(html).toContain("GO ACADEMIX");
});

test("blog HTML contains the article rather than an empty app shell", () => {
  const html = readRenderedPage("/blog/cna-school-growth-case-study");
  expect(html).toContain("How We Grew a CNA School");
  expect(html).toContain("Where they started");
  expect(html).toContain("Book a free consultation");
});

test("every pre-rendered page carries its own title, description and canonical", () => {
  const titles = new Set<string>();
  for (const pathname of paths) {
    const html = fs.readFileSync(outputFile(pathname), "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const pageTitles = [...head.matchAll(/<title[^>]*>([^<]+)<\/title>/g)].map((m) => m[1]);
    expect(pageTitles.length).toBe(1);
    titles.add(pageTitles[0]);
    expect([...head.matchAll(/<meta[^>]*name="description"/g)].length).toBe(1);
    const canonicals = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
    expect(canonicals).toEqual([`https://goacademix.com${pathname}`]);
    expect([...head.matchAll(/property="og:title"/g)].length).toBe(1);
    expect(head).toContain(`property="og:url" content="https://goacademix.com${pathname}"`);
  }
  expect(titles.size).toBe(paths.length);
});
