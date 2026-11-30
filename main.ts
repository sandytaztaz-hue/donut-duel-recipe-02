import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const recipePath = join(scriptDir, "recipe.md");
process.stdout.write(readFileSync(recipePath, "utf-8"));
