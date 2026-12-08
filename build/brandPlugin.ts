// Build plugin: turns src/config/site.ts and src/config/theme.ts into
// the page title, meta tags, web app manifest, icons and link-preview
// image, and checks data/*.json before every build.
//
// Nothing here needs editing to rename or recolour the game.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import type { Plugin, ViteDevServer } from "vite";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { copy, fill } from "../src/config/copy.ts";
import { site } from "../src/config/site.ts";
import { colors } from "../src/config/theme.ts";
import { analyticsScript } from "../src/lib/analytics.ts";
import { STORAGE_KEYS } from "../src/lib/storageKeys.ts";
import { parseJsonFile, validateContent } from "../src/lib/validate.ts";

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, "..");

// ---------------------------------------------------------------- content check

export function checkContentFiles(): string[] {
  const dishes = parseJsonFile(readFileSync(resolve(root, "data/dishes.json"), "utf8"), "data/dishes.json");
  const puzzles = parseJsonFile(readFileSync(resolve(root, "data/puzzles.json"), "utf8"), "data/puzzles.json");
  const parseErrors = [dishes.error, puzzles.error].filter((e): e is string => !!e);
  if (parseErrors.length) return parseErrors;
  return validateContent(dishes.data, puzzles.data);
}

function formatProblems(errors: string[]): string {
  return (
    `\n\nThe game content has ${errors.length} problem${errors.length === 1 ? "" : "s"}:\n\n` +
    errors.map((e) => `  • ${e}`).join("\n") +
    `\n\nFix ${errors.length === 1 ? "it" : "them"} in data/dishes.json or data/puzzles.json and try again.` +
    ` The live game is unchanged until the build succeeds.\n`
  );
}

// ---------------------------------------------------------------- icons

export function faviconSvg(opts: { maskable?: boolean } = {}): string {
  const bg = colors.chilli.light;
  const fg = colors.paper.light;
  const spark = colors.turmeric.light;
  const radius = opts.maskable ? 0 : 14;
  // In maskable icons the safe zone is the centre 80%, so shrink the mark.
  const t = opts.maskable ? "translate(6.4 6.4) scale(0.8)" : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${bg}"/>
  <g transform="${t}">
    <path d="M35 33 L51 14" stroke="${fg}" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M12 34 h28 a14 14 0 0 1 -28 0 z" fill="${fg}"/>
    <circle cx="20" cy="22" r="2.6" fill="${spark}"/>
    <circle cx="28" cy="16" r="2.2" fill="${spark}"/>
    <circle cx="31" cy="25" r="1.8" fill="${spark}"/>
  </g>
</svg>`;
}

function svgToPng(svg: string, width: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

// ---------------------------------------------------------------- link preview image

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): El => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

function fontFile(pkg: string, file: string): Buffer {
  return readFileSync(resolve(require.resolve(`${pkg}/package.json`), "..", "files", file));
}

export async function ogImagePng(): Promise<Buffer> {
  const c = (k: keyof typeof colors) => colors[k].light;
  const steps = ["1", "2", "3", "4", "5", "6"];
  const tree = h(
    "div",
    {
      width: 1200,
      height: 630,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: c("paper"),
      fontFamily: "Body",
    },
    h(
      "div",
      {
        width: 1000,
        height: 470,
        display: "flex",
        flexDirection: "column",
        background: c("card"),
        borderRadius: 18,
        border: `2px solid ${c("line")}`,
        boxShadow: `0 24px 50px -24px ${c("ink")}66`,
        padding: "56px 70px",
        position: "relative",
        backgroundImage: `repeating-linear-gradient(180deg, transparent 0px, transparent 47px, ${c("cardRule")} 47px, ${c("cardRule")} 49px)`,
      },
      h("div", { position: "absolute", left: 50, top: 0, bottom: 0, width: 3, background: c("cardMargin") }),
      h(
        "div",
        { display: "flex", fontSize: 30, color: c("chilli"), fontWeight: 700 },
        copy.meta.previewLabel,
      ),
      h(
        "div",
        {
          display: "flex",
          fontFamily: "Heading",
          // Shrink long names so they fit on one line.
          fontSize: Math.min(150, Math.floor(1500 / Math.max(site.name.length, 1))),
          lineHeight: 1.05,
          color: c("ink"),
          marginTop: 14,
        },
        site.name,
      ),
      h(
        "div",
        { display: "flex", fontSize: 34, lineHeight: 1.3, color: c("inkMuted"), marginTop: 16, maxWidth: 820 },
        site.tagline,
      ),
      h(
        "div",
        { display: "flex", gap: 14, marginTop: "auto" },
        ...steps.map((s, i) =>
          h(
            "div",
            {
              width: 70,
              height: 50,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              background: i === 0 ? c("turmeric") : c("cardBack"),
              color: c("ink"),
              border: `2px solid ${c("line")}`,
            },
            s,
          ),
        ),
      ),
    ),
  );
  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Heading", data: fontFile("@fontsource/young-serif", "young-serif-latin-400-normal.woff"), weight: 400, style: "normal" },
      { name: "Body", data: fontFile("@fontsource/atkinson-hyperlegible-next", "atkinson-hyperlegible-next-latin-400-normal.woff"), weight: 400, style: "normal" },
      { name: "Body", data: fontFile("@fontsource/atkinson-hyperlegible-next", "atkinson-hyperlegible-next-latin-700-normal.woff"), weight: 700, style: "normal" },
    ],
  });
  return svgToPng(svg, 1200);
}

// ---------------------------------------------------------------- manifest

export function manifestJson(): string {
  return JSON.stringify(
    {
      name: site.name,
      short_name: site.name,
      description: site.tagline,
      // Paths are relative to the manifest, so they work in any folder.
      start_url: "./",
      display: "standalone",
      background_color: colors.paper.light,
      theme_color: colors.paper.light,
      icons: [
        { src: "icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        { src: "favicon.svg", sizes: "any", type: "image/svg+xml" },
      ],
    },
    null,
    2,
  );
}

// ---------------------------------------------------------------- html

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The folder part of siteUrl, with slashes at both ends: "/" or "/my_game_site/". */
export function sitePath(): string {
  return new URL(site.siteUrl).pathname.replace(/\/*$/, "/");
}

export function htmlValues(base = "/"): Record<string, string> {
  return {
    base: escapeHtml(base),
    name: escapeHtml(site.name),
    title: escapeHtml(fill(copy.meta.pageTitle, { name: site.name })),
    description: escapeHtml(site.tagline),
    siteUrl: escapeHtml(site.siteUrl),
    ogImage: escapeHtml(`${site.siteUrl}/og-image.png`),
    themeLight: colors.paper.light,
    themeDark: colors.paper.dark,
    themeKey: STORAGE_KEYS.theme,
  };
}

// ---------------------------------------------------------------- the plugin

export function brandPlugin(): Plugin {
  const assets: Record<string, { type: string; make: () => Promise<Buffer | string> | Buffer | string }> = {
    "favicon.svg": { type: "image/svg+xml", make: () => faviconSvg() },
    "apple-touch-icon.png": { type: "image/png", make: () => svgToPng(faviconSvg({ maskable: true }), 180) },
    "icon-192.png": { type: "image/png", make: () => svgToPng(faviconSvg(), 192) },
    "icon-512.png": { type: "image/png", make: () => svgToPng(faviconSvg(), 512) },
    "icon-maskable-512.png": { type: "image/png", make: () => svgToPng(faviconSvg({ maskable: true }), 512) },
    "og-image.png": { type: "image/png", make: () => ogImagePng() },
    "manifest.webmanifest": { type: "application/manifest+json", make: () => manifestJson() },
  };
  let isBuild = false;
  let base = "/";

  return {
    name: "game-brand-and-content-check",
    configResolved(config) {
      isBuild = config.command === "build";
      base = config.base;
    },
    buildStart() {
      const errors = checkContentFiles();
      if (errors.length) {
        if (isBuild) this.error(formatProblems(errors));
        else this.warn(formatProblems(errors));
      }
    },
    transformIndexHtml(html) {
      const values: Record<string, string> = {
        ...htmlValues(base),
        analytics: isBuild ? analyticsScript(site.analyticsCode) : "",
      };
      return html.replace(/\{\{(\w+)\}\}/g, (m, key: string) => values[key] ?? m);
    },
    configureServer(server: ViteDevServer) {
      const cache = new Map<string, Buffer | string>();
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? "").split("?")[0].replace(/^\//, "");
        const asset = assets[path];
        if (!asset) return next();
        try {
          if (!cache.has(path)) cache.set(path, await asset.make());
          res.setHeader("Content-Type", asset.type);
          res.end(cache.get(path));
        } catch (e) {
          next(e);
        }
      });
      // Re-check content whenever a data file changes, and show problems on screen.
      server.watcher.add(resolve(root, "data"));
      server.watcher.on("change", (file) => {
        if (!/[\\/]data[\\/].+\.json$/.test(file)) return;
        const errors = checkContentFiles();
        if (errors.length) {
          server.config.logger.error(formatProblems(errors));
          server.ws.send({ type: "error", err: { message: formatProblems(errors), stack: "" } });
        }
      });
    },
    async generateBundle() {
      for (const [fileName, asset] of Object.entries(assets)) {
        this.emitFile({ type: "asset", fileName, source: await asset.make() });
      }
    },
  };
}
