// Counting for the owner's GoatCounter dashboard (see analyticsCode in
// src/config/site.ts). GoatCounter uses no cookies and doesn't track people:
// it only adds one to a counter. If the counter script isn't on the page
// (development, analyticsCode left empty, or blocked by the browser), these
// calls do nothing.

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string; title?: string; event?: boolean }) => void };
  }
}

/** Names shown in the GoatCounter dashboard. Not seen by players. */
export const EVENTS = {
  won: { path: "finished-won", title: "Finished the game: named the dish" },
  lost: { path: "finished-lost", title: "Finished the game: didn't name the dish" },
} as const;

/** Count one finished game. Called once, at the moment the dish round ends. */
export function countFinished(won: boolean): void {
  try {
    window.goatcounter?.count?.({ ...(won ? EVENTS.won : EVENTS.lost), event: true });
  } catch {
    // Counting must never break the game.
  }
}

/**
 * The GoatCounter script, built only into the live site. Accepts the bare
 * code ("example") or a pasted address ("https://example.goatcounter.com/count").
 */
export function analyticsScript(code: string): string {
  const trimmed = code.trim();
  if (!trimmed) return "";
  const id = (trimmed.match(/([a-z0-9-]+)\.goatcounter\.com/i)?.[1] ?? trimmed).toLowerCase();
  if (!/^[a-z0-9-]+$/.test(id)) {
    throw new Error(
      `analyticsCode in src/config/site.ts should be just your GoatCounter code, like "example" (from example.goatcounter.com). It is "${code}".`,
    );
  }
  return `<script data-goatcounter="https://${id}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`;
}
