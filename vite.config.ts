import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { brandPlugin, sitePath } from "./build/brandPlugin.ts";

// Unit-test settings live in vitest.config.ts.
// The built site lives in the folder part of siteUrl (e.g. "/my_game_site/"
// on GitHub Pages), and `vite preview` serves it from there too. The dev
// server always runs at "/".
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? sitePath() : "/",
  plugins: [react(), brandPlugin()],
}));
