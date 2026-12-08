import { useEffect, useId, useRef, type ReactNode } from "react";
import { copy } from "../config/copy";
import { CloseIcon } from "./Icons";

/**
 * A pop-up panel built on the browser's <dialog>: it traps keyboard focus,
 * closes with Escape or a tap outside, and gives focus back afterwards.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      d.showModal();
      // Put focus on the sheet's main button if it has one, otherwise the close button.
      d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={titleId}
      onClose={() => {
        onClose();
        returnFocus.current?.focus?.();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div
        className="flex h-full items-end justify-center sm:items-center sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="sheet-panel max-h-[92%] w-full max-w-[30rem] overflow-y-auto rounded-t-[22px] border border-b-0 border-line bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-lift sm:rounded-[22px] sm:border-b">
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-line sm:hidden" aria-hidden />
          <div className="flex items-center justify-between gap-3">
            <h2 id={titleId} className="font-heading text-[1.6rem] leading-tight">
              {title}
            </h2>
            <button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-paperDeep"
              aria-label={copy.sheet.close}
              onClick={() => ref.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>
          {open && children}
        </div>
      </div>
    </dialog>
  );
}
