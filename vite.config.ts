/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { brandPlugin } from "./build/brandPlugin.ts";

export default defineConfig({
  plugins: [react(), brandPlugin()],
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    // The default "threads" pool crashes on Windows ARM with this Node version.
    pool: "forks",
  },
});
