// Runs the unit tests (Vitest) from the project folder's real, correctly
// cased path. On Windows, a terminal opened at "d:\project" (lowercase drive
// letter, as VS Code often does) makes Vitest load itself twice and crash
// with "Cannot read properties of undefined (reading 'config')".
import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = realpathSync.native(resolve(dirname(fileURLToPath(import.meta.url)), ".."));
const vitest = resolve(root, "node_modules", "vitest", "vitest.mjs");
const result = spawnSync(process.execPath, [vitest, "run", ...process.argv.slice(2)], { cwd: root, stdio: "inherit" });
process.exit(result.status ?? 1);
