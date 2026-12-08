// Renaming the game must be a one-line change in src/config/site.ts.
// This test fails if the game's name is typed anywhere else.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "../src/config/site";

const root = resolve(import.meta.dirname, "..");

// Folders that are generated, installed or not part of the game's source.
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", "test-results", "playwright-report", "screenshots", ".vite", ".claude"]);
// Files where the name is allowed:
//  - site.ts is where the name lives.
//  - CLAUDE.md is the owner's own notes for the assistant.
//  - data/*.json holds dish names, and a real dish may legitimately share a word with the game's name;
//    CONTENT_REVIEW.md is generated from those files.
const ALLOWED = new Set(["src/config/site.ts", "CLAUDE.md", "data/dishes.json", "data/puzzles.json", "CONTENT_REVIEW.md"]);
const TEXT_EXT = /\.(ts|tsx|js|mjs|cjs|json|html|css|md|txt|webmanifest|svg|yml|yaml|toml)$/i;

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return SKIP_DIRS.has(name) ? [] : listFiles(full);
    return TEXT_EXT.test(name) && name !== "package-lock.json" ? [full] : [];
  });
}

describe("the game name lives only in src/config/site.ts", () => {
  it("is not typed anywhere else", () => {
    const pattern = new RegExp(`\\b${site.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    const offenders = listFiles(root)
      .map((f) => relative(root, f).replace(/\\/g, "/"))
      .filter((f) => !ALLOWED.has(f))
      .filter((f) => pattern.test(readFileSync(join(root, f), "utf8")));
    expect(offenders, `The game name appears in: ${offenders.join(", ")}`).toEqual([]);
  });
});
