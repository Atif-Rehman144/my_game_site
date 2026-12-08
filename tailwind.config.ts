import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import { colors, fonts } from "./src/config/theme";

// Colours and fonts come from src/config/theme.ts. This file only wires
// them into Tailwind: each colour becomes a CSS variable that switches
// between its light and dark value.

function hexToRgbChannels(hex: string): string {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

const names = Object.keys(colors) as (keyof typeof colors)[];
const cssVar = (name: string) => `--c-${name.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    // Only theme colours exist, so components can't use stray raw colours.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ...Object.fromEntries(names.map((n) => [n, `rgb(var(${cssVar(n)}) / <alpha-value>)`])),
    },
    fontFamily: {
      heading: [...fonts.heading],
      body: [...fonts.body],
    },
    extend: {
      boxShadow: {
        card: "0 1px 0 rgb(var(--c-line) / 1), 0 6px 18px -8px rgb(var(--c-ink) / 0.25)",
        lift: "0 10px 30px -12px rgb(var(--c-ink) / 0.35)",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": Object.fromEntries(names.map((n) => [cssVar(n), hexToRgbChannels(colors[n].light)])),
        ":root.dark": Object.fromEntries(names.map((n) => [cssVar(n), hexToRgbChannels(colors[n].dark)])),
      });
    }),
  ],
} satisfies Config;
