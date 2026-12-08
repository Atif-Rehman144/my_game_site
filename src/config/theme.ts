// =====================================================================
//  THEME: every colour and font the game uses.
//
//  Colours are written as hex codes (#RRGGBB). Each colour has a light
//  version and a dark version (for phones set to dark mode).
//  Change a value here and the whole game, the app icon and the
//  link-preview image follow. Nothing else in the code sets colours.
// =====================================================================

export const colors = {
  /** The page background: warm recipe paper. */
  paper: { light: "#F5EFE3", dark: "#191512" },
  /** Slightly darker paper, for panels and the bottom bar. */
  paperDeep: { light: "#ECE3D2", dark: "#221D19" },
  /** Index cards (clue cards, result cards). */
  card: { light: "#FFFCF5", dark: "#2A241F" },
  /** The ruled lines printed on index cards. */
  cardRule: { light: "#D6E2EA", dark: "#38414A" },
  /** The red margin line on index cards. */
  cardMargin: { light: "#EBB3AA", dark: "#6E3A33" },
  /** The back of a clue card that hasn't been turned over yet. */
  cardBack: { light: "#E3D3B4", dark: "#3A3029" },
  /** Main text. */
  ink: { light: "#2B211A", dark: "#F2E9DA" },
  /** Secondary text: hints, labels, small print. */
  inkMuted: { light: "#6B5D51", dark: "#B9AA97" },
  /** Thin borders and dividers. */
  line: { light: "#D9CCB6", dark: "#40372F" },

  /** Turmeric: highlights and "close" feedback. */
  turmeric: { light: "#E3A72F", dark: "#F0BE52" },
  /** Turmeric, darker, for text that needs to be readable. */
  turmericInk: { light: "#8A5A00", dark: "#F5CD72" },
  /** Chilli red: the main button and "no match" marks. */
  chilli: { light: "#BF3420", dark: "#F07A62" },
  /** Text placed on top of chilli red. */
  onChilli: { light: "#FFF8EE", dark: "#1D1310" },
  /** Curry-leaf green: "match" marks and good results. */
  curry: { light: "#4A6B29", dark: "#A3C474" },
  /** Text placed on top of curry-leaf green. */
  onCurry: { light: "#FBFFF4", dark: "#141A0E" },
} as const;

export const fonts = {
  /** Headings, the game name, dish names and clue text. A warm, characterful serif. */
  heading: ["Young Serif", "Georgia", "serif"],
  /** Buttons, inputs and all other interface text. A clean, very readable sans. */
  body: ["Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", "system-ui", "sans-serif"],
} as const;

export type ColorToken = keyof typeof colors;
