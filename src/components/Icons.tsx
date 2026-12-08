import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P): P => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
  ...p,
});

/** The game's mark: a tempering ladle with three sparks. Colours come from theme tokens. */
export function LogoMark(p: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden focusable={false} {...p}>
      <rect width="64" height="64" rx="14" className="fill-chilli" />
      <path d="M35 33 L51 14" className="stroke-paper" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M12 34 h28 a14 14 0 0 1 -28 0 z" className="fill-paper" />
      <circle cx="20" cy="22" r="2.6" className="fill-turmeric" />
      <circle cx="28" cy="16" r="2.2" className="fill-turmeric" />
      <circle cx="31" cy="25" r="1.8" className="fill-turmeric" />
    </svg>
  );
}

export const HelpIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.1-2.4 3.7" />
    <circle cx="12" cy="17" r="0.6" fill="currentColor" />
  </svg>
);

export const StatsIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 20V11M12 20V5M19 20v-6" />
  </svg>
);

export const SunIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
  </svg>
);

export const MoonIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2.4, ...p })}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const CrossIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2.4, ...p })}>
    <path d="M7 7l10 10M17 7 7 17" />
  </svg>
);

export const ArrowUpIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2.2, ...p })}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

export const ArrowDownIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2.2, ...p })}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const TargetIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export const ShareIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8" />
    <path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5" />
  </svg>
);

export const SkipIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 6l7 6-7 6zM13 6l7 6-7 6z" />
  </svg>
);

/** One "guess left" marker: a chilli. Filled when available, outlined once used. */
export function ChilliIcon({ spent, ...p }: P & { spent?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable={false} width={22} height={22} {...p}>
      <path
        d="M15.5 6.2c-1.6.2-2.6 1.6-3 3.4-.7 3.3-3.4 7-8 8.6 4.9 2.3 11.6-.4 13-6.6.5-2.2-.3-4.6-2-5.4Z"
        className={spent ? "fill-transparent stroke-inkMuted/50" : "fill-chilli stroke-chilli"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 6.3c.1-1.4.9-2.6 2.4-3.1M14.3 6.6c.9-.7 2.3-.7 3.3.2"
        className={spent ? "stroke-inkMuted/50" : "stroke-curry"}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Small icons on each clue card, one per cooking step. */
export const StepIcons = [
  // 1 base: a basket of three
  (p: P) => (
    <svg {...base(p)}>
      <circle cx="8" cy="9" r="2.5" />
      <circle cx="12.5" cy="7" r="2.5" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M4 12h16l-2 7.5H6z" />
    </svg>
  ),
  // 2 more ingredients: spice jars
  (p: P) => (
    <svg {...base(p)}>
      <path d="M5 9h6v11H5zM13 7h6v13h-6z" />
      <path d="M6 6h4v3H6zM14 4h4v3h-4z" />
    </svg>
  ),
  // 3 first step: a pot
  (p: P) => (
    <svg {...base(p)}>
      <path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
      <path d="M2 10h20M9 6.5c0-1 1-1.5 1-2.5M14 6.5c0-1 1-1.5 1-2.5" />
    </svg>
  ),
  // 4 technique: flame
  (p: P) => (
    <svg {...base(p)}>
      <path d="M12 21a6 6 0 0 0 6-6c0-4-3-5.5-3.5-9.5-2 1.5-3 3.5-3 5.5-1-.5-1.8-1.5-2-2.5C8 10 6 12 6 15a6 6 0 0 0 6 6Z" />
    </svg>
  ),
  // 5 finish: a sprig
  (p: P) => (
    <svg {...base(p)}>
      <path d="M6 20c3-5 6-9 12-14" />
      <path d="M10 14c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4ZM13.5 10.5c0-2.5 1.5-4 4-4 0 2.5-1.5 4-4 4ZM13 15.5c0-2 1.5-3.5 4-3.5 0 2-1.5 3.5-4 3.5Z" />
    </svg>
  ),
  // 6 served: a plate
  (p: P) => (
    <svg {...base(p)}>
      <ellipse cx="12" cy="14" rx="9" ry="4.5" />
      <ellipse cx="12" cy="13.5" rx="5" ry="2.2" />
      <path d="M12 4v4" />
    </svg>
  ),
];
