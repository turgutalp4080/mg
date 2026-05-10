"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ToastVariant = "success" | "info" | "error";

interface Toast {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (input: Omit<Toast, "id" | "variant"> & { variant?: ToastVariant }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantStyles: Record<ToastVariant, string> = {
  success: "border-emerald-400/30 shadow-[0_0_24px_rgba(16,185,129,0.35)]",
  info: "border-violet-400/30 shadow-glow-violet",
  error: "border-rose-400/30 shadow-[0_0_24px_rgba(244,63,94,0.35)]",
};

const variantIcon: Record<ToastVariant, string> = {
  success: "\u2713",
  info: "\u2139",
  error: "\u2715",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback<ToastContextValue["toast"]>(
    ({ title, description, variant = "success" }) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2800);
    },
    [],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Toast viewport */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-full max-w-sm flex-col gap-3"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={[
              "pointer-events-auto flex items-start gap-3 rounded-xl px-4 py-3",
              "bg-bg-card/95 backdrop-blur-xl border text-sm text-white",
              "animate-fade-up",
              variantStyles[t.variant],
            ].join(" ")}
          >
            <span
              className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/10 text-xs font-bold"
              aria-hidden
            >
              {variantIcon[t.variant]}
            </span>
            <div className="flex-1">
              <p className="font-semibold">{t.title}</p>
              {t.description ? (
                <p className="mt-0.5 text-white/70 text-xs">{t.description}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
