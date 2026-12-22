import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");

describe("thanks.md", () => {
  it("holds the single line Thanks for reading.", () => {
    expect(readFileSync(path.join(root, "thanks.md"), "utf8")).toBe(
      "Thanks for reading.\n",
    );
  });
});
