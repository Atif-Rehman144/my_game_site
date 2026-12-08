import { defineConfig } from "vitest/config";

// Unit tests don't need the app's build plugin, and keep their own cache
// folder so the dev server and builds can't leave it in a bad state.
// Run them with `npm test` (see scripts/run-unit-tests.mjs for why).
export default defineConfig({
  cacheDir: "node_modules/.vitest",
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    // The default "threads" pool crashed on Windows ARM with this Node version.
    pool: "forks",
  },
});
