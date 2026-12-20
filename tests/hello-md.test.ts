import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The greeting lives at the repository root. The test reads it from disk, the
// same way a reader would, and checks the exact content.
const root = path.resolve(import.meta.dirname, "..");

describe("hello.md", () => {
  it("is a single line greeting that ends with a period", () => {
    const content = readFileSync(path.join(root, "hello.md"), "utf8");
    expect(content).toBe("Hello from the factory.\n");
  });
});
