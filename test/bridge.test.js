import { test, expect } from "bun:test";
import { execFileSync } from "node:child_process";

test("stdio initialize and tools/list against NatalChat", () => {
  const result = execFileSync("node", ["test/check-remote.mjs"], {encoding:"utf8"});
  expect(result).toContain("initialize OK, tools/list OK");
}, 45000);
