import { defineConfig } from "@playwright/test";
import { sitePath } from "./build/brandPlugin.ts";

// End-to-end tests play the game in a real browser. The gameplay tests run
// against the development server, because the ?day=N preview only works
// there. One smoke test runs against the real production build.
const viewports = {
  phone: { width: 360, height: 740 },
  desktop: { width: 1280, height: 800 },
};
const DEV = "http://localhost:5199";
// The production build lives in siteUrl's folder, e.g. /my_game_site/.
const PROD = `http://localhost:4199${sitePath()}`;
const gameplay = { testMatch: "game.spec.ts" };

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  use: {
    baseURL: DEV,
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  projects: [
    { name: "phone-light", ...gameplay, use: { viewport: viewports.phone, colorScheme: "light", hasTouch: true, isMobile: true } },
    { name: "phone-dark", ...gameplay, use: { viewport: viewports.phone, colorScheme: "dark", hasTouch: true, isMobile: true } },
    { name: "desktop-light", ...gameplay, use: { viewport: viewports.desktop, colorScheme: "light" } },
    { name: "desktop-dark", ...gameplay, use: { viewport: viewports.desktop, colorScheme: "dark" } },
    { name: "production", testMatch: "production.spec.ts", use: { baseURL: PROD, viewport: viewports.phone } },
  ],
  webServer: [
    { command: "npm run dev -- --port 5199 --strictPort", url: DEV, reuseExistingServer: true, timeout: 60_000 },
    { command: "npm run build && npx vite preview --port 4199 --strictPort", url: PROD, reuseExistingServer: true, timeout: 120_000 },
  ],
});
