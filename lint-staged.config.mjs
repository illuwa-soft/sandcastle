// Biome formats staged files only (its linter is off; oxlint owns linting).
// --no-errors-on-unmatched: staged files that biome.json ignores (dist,
// .changeset, api-report, CONTRIBUTORS.md) are skipped instead of failing the
// hook. biome.json is strict JSON and takes no comments, so the reason for the
// last one is recorded here: the issue that asked for CONTRIBUTORS.md fixes
// its lines exactly, and Biome would put a blank line after its heading.
const config = {
  "*.{ts,tsx,js,jsx,mjs,cjs,json,md,yml,yaml}":
    "biome format --write --no-errors-on-unmatched",
};

export default config;
