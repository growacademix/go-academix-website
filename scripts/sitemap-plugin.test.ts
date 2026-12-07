import { test, expect } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { generateSitemap, isMarketingPath } from "./sitemap-plugin";

test("application login is not a marketing page", () => {
  expect(isMarketingPath("/login")).toBe(false);
});

test("school enrollment root is not a marketing page", () => {
  expect(isMarketingPath("/s/inspirecnaschool/")).toBe(false);
});

test("public school courses are not marketing pages", () => {
  expect(isMarketingPath("/s/inspirecnaschool/courses-public")).toBe(false);
});

test("individual school courses are not marketing pages", () => {
  expect(isMarketingPath("/s/inspirecnaschool/course/example")).toBe(false);
});

test("sitemap automatically includes added marketing pages and legal pages", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "marketing-sitemap-"));
  try {
    fs.mkdirSync(path.join(root, "src/data"), { recursive: true });
    fs.mkdirSync(path.join(root, "public"));
    fs.writeFileSync(path.join(root, "src/App.tsx"), ["/", "/privacy", "/terms", "/new-marketing-page", "/login", "/s/inspirecnaschool/", "/s/inspirecnaschool/courses-public", "/s/inspirecnaschool/course/:id", "*"].map(route => `<Route path="${route}" />`).join("\n"));
    fs.writeFileSync(path.join(root, "src/data/blogPosts.ts"), 'slug: "new-post", date: "2026-12-01"');
    generateSitemap(root);
    const xml = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    expect(locations).toEqual(["https://goacademix.com/", "https://goacademix.com/privacy", "https://goacademix.com/terms", "https://goacademix.com/new-marketing-page", "https://goacademix.com/blog/new-post"]);
    expect([...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(match => match[1])).toEqual(["2026-12-01"]);
    fs.writeFileSync(path.join(root, "src/data/blogPosts.ts"), 'slug: "undated-post"');
    generateSitemap(root);
    expect(fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8")).not.toContain("<lastmod>");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});