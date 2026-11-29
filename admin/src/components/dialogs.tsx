"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type ConfirmOptions = {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** "danger" colours the confirm button red and focuses Cancel first. */
  tone?: "default" | "danger";
};

type Ask = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<Ask | null>(null);
const UnsavedContext = createContext<{ dirty: boolean; setDirty: (v: boolean) => void }>({
  dirty: false,
  setDirty: () => {},
});

/** `const confirm = useConfirm(); if (await confirm({ title: "…" })) …` */
export function useConfirm() {
  const ask = useContext(ConfirmContext);
  if (!ask) throw new Error("useConfirm must be used inside <DialogProvider>");
  return ask;
}

/** Lets an editor report unsaved changes so navigation and logout can warn. */
export const useUnsaved = () => useContext(UnsavedContext);

type Pending = ConfirmOptions & { resolve: (value: boolean) => void };

export function DialogProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<Pending | null>(null);
  const [dirty, setDirty] = useState(false);

  const ask = useCallback<Ask>(
    (options) => new Promise<boolean>((resolve) => setPending({ ...options, resolve })),
    [],
  );

  const close = (result: boolean) => {
    pending?.resolve(result);
    setPending(null);
  };

  // Browser-level warning when closing or reloading the tab with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  return (
    <ConfirmContext.Provider value={ask}>
      <UnsavedContext.Provider value={{ dirty, setDirty }}>
        {children}
        {pending && <ConfirmDialog options={pending} onClose={close} />}
      </UnsavedContext.Provider>
    </ConfirmContext.Provider>
  );
}

function ConfirmDialog({ options, onClose }: { options: ConfirmOptions; onClose: (result: boolean) => void }) {
  const danger = options.tone === "danger";
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    (danger ? cancelRef : confirmRef).current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [danger]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose(false);
    }
    if (event.key === "Tab") {
      // Keep focus inside the dialog.
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
      onKeyDown={onKeyDown}
    >
      <div
        className="dialog-backdrop absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => onClose(false)}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby={options.message ? "dialog-message" : undefined}
        className="dialog-panel relative w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
      >
        <span
          aria-hidden="true"
          className={`mb-4 flex size-12 items-center justify-center rounded-2xl ${
            danger ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {danger ? (
              <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            ) : (
              <path d="M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z" />
            )}
          </svg>
        </span>
        <h2 id="dialog-title" className="text-xl font-extrabold tracking-tight">
          {options.title}
        </h2>
        {options.message && (
          <p id="dialog-message" className="mt-2 text-sm text-muted-foreground">
            {options.message}
          </p>
        )}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={() => onClose(false)}
            className="h-11 cursor-pointer rounded-xl border border-border bg-card px-5 text-sm font-semibold transition hover:bg-muted"
          >
            {options.cancelLabel ?? "Cancel"}
          </button>
          <button
            ref={confirmRef}
            type="button"
            onClick={() => onClose(true)}
            className={`h-11 cursor-pointer rounded-xl px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 ${
              danger ? "bg-destructive shadow-lg shadow-destructive/30" : "bg-primary shadow-lg shadow-primary/30"
            }`}
          >
            {options.confirmLabel ?? "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
