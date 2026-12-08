# Tadka (working name)

A daily food-guessing web game. Static site: Vite, React, TypeScript, Tailwind.
The owner is not a developer and edits content and settings by hand.

## Rules that always apply
- The game name, colours, fonts, player-facing text and game settings live
  only in src/config/. Never hard-code them elsewhere.
- Dishes and puzzles live in data/*.json. Keep them human-readable.
- After launch, never reorder or remove puzzles that have already been
  played; add new ones at the end.
- Mobile first: check every interface change at 360px wide, in light and
  dark themes.
- Before saying work is finished: run the build and tests, then look at the
  result in a browser with Playwright and fix what looks off.
- When you change how something is edited, update EDITING.md.
- Explain changes to me in plain language, without jargon.