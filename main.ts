import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry point: print the recipe stored in recipe.md.
// The recipe text lives only in recipe.md; this file just reads it.
// Resolves recipe.md relative to this script, so it works from any cwd,
// and writes the content exactly as-is (no extra trailing blank line).
const recipePath = join(dirname(fileURLToPath(import.meta.url)), "recipe.md");
const content = readFileSync(recipePath, "utf8");
process.stdout.write(content);
