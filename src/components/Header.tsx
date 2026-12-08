import { copy, fill } from "../config/copy";
import { site } from "../config/site";
import { HelpIcon, LogoMark, MoonIcon, StatsIcon, SunIcon } from "./Icons";
import { IconButton } from "./ui";

export function Header({
  number,
  theme,
  onToggleTheme,
  onHelp,
  onStats,
}: {
  number: number;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onHelp: () => void;
  onStats: () => void;
}) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2.5 border-b border-line/80 pl-4 pr-2">
      <LogoMark className="h-8 w-8 shrink-0" />
      <h1 className="font-heading text-[1.55rem] leading-none tracking-[-0.01em]">{site.name}</h1>
      <span className="mt-1 text-[0.95rem] font-bold text-inkMuted" aria-label={fill(copy.header.puzzleLabel, { number })}>
        #{number}
      </span>
      <div className="ml-auto flex items-center">
        <IconButton label={copy.header.help} onClick={onHelp}>
          <HelpIcon />
        </IconButton>
        <IconButton label={copy.header.stats} onClick={onStats}>
          <StatsIcon />
        </IconButton>
        <IconButton label={theme === "dark" ? copy.header.toLight : copy.header.toDark} onClick={onToggleTheme}>
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </IconButton>
      </div>
    </header>
  );
}
