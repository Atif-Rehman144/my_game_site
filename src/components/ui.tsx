import type { ComponentProps, ReactNode } from "react";

export function PrimaryButton({ className = "", ...p }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={
        "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-chilli px-6 text-[1.05rem] font-bold text-onChilli " +
        "shadow-[0_3px_0_rgb(var(--c-ink)/0.25)] transition active:translate-y-[2px] active:shadow-none " +
        "disabled:cursor-not-allowed disabled:bg-line disabled:text-inkMuted disabled:shadow-none " +
        className
      }
      {...p}
    />
  );
}

export function TextButton({ className = "", ...p }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={
        "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-3 text-[0.95rem] font-bold text-inkMuted " +
        "underline decoration-line decoration-2 underline-offset-4 hover:text-ink " +
        className
      }
      {...p}
    />
  );
}

export function IconButton({ label, children, ...p }: { label: string; children: ReactNode } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-paperDeep"
      {...p}
    >
      {children}
    </button>
  );
}
