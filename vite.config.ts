import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { brandPlugin } from "./build/brandPlugin.ts";

// Unit-test settings live in vitest.config.ts.
export default defineConfig({
  plugins: [react(), brandPlugin()],
});
