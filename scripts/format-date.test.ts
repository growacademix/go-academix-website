import { test, expect } from "bun:test";
import { formatPostDate } from "../src/lib/formatDate";

test("a post dated July 17 shows July 17 for visitors in US time zones", () => {
  process.env.TZ = "America/Los_Angeles";
  expect(formatPostDate("2026-07-17")).toBe("July 17, 2026");
  process.env.TZ = "Pacific/Auckland";
  expect(formatPostDate("2026-11-09")).toBe("November 9, 2026");
});
