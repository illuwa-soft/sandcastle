import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("hello.md", () => {
  it("contains exactly the greeting line, ending with a period", () => {
    const content = readFileSync(resolve(import.meta.dirname, "..", "hello.md"), "utf8");
    expect(content).toBe("Hello from the factory.\n");
  });
});
