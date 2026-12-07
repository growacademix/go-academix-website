import { test, expect } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { APP_LOGIN_URL } from "../src/lib/appUrls";

const root = path.join(import.meta.dir, "..");

test("marketing site login path points at the application login", () => {
  expect(APP_LOGIN_URL).toBe("https://app.goacademix.com/login");
});

test("marketing site declares a login route instead of a missing page", () => {
  const app = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
  expect(app).toContain('<Route path="/login"');
});
