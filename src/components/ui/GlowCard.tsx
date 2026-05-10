"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  /** When true, render the animated conic border for emphasis */
  highlight?: boolean;
  /** Accent color for the spotlight glow */
  accent?: "violet" | "cyan" | "pink" | "lime";
}

const accentColors: Record<NonNullable<GlowCardProps["accent"]>, string> = {
  violet: "rgba(139, 92, 246, 0.35)",
  cyan: "rgba(34, 211, 238, 0.35)",
  pink: "rgba(236, 72, 153, 0.35)",
  lime: "rgba(163, 230, 53, 0.30)",
};

/**
 * Interactive card with a mouse-following spotlight glow and optional
 * animated gradient border. Pure CSS driven for performance.
 */
export function GlowCard({
  children,
  className,
  highlight,
  accent = "violet",
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const color = accentColors[accent];

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={[
        "group relative rounded-2xl",
        "card-surface",
        "transition-transform duration-300 will-change-transform",
        "hover:-translate-y-1",
        highlight ? "glow-border" : "",
        className ?? "",
      ].join(" ")}
      style={{
        // Spotlight layer data
        ["--spot" as never]: color,
      }}
    >
      {/* Spotlight overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--spot), transparent 60%)",
        }}
      />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default GlowCard;
