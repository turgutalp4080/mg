"use client";

import { useEffect, useState } from "react";
import { whatsappUrl, siteConfig } from "@/lib/site";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      className={[
        "fixed bottom-6 left-6 z-[90] group",
        "inline-flex items-center gap-3 rounded-full",
        "bg-emerald-500 text-white pl-3 pr-4 py-3",
        "shadow-[0_0_32px_rgba(16,185,129,0.55)]",
        "transition-all duration-300",
        "hover:bg-emerald-400 hover:shadow-[0_0_48px_rgba(16,185,129,0.7)]",
        "hover:-translate-y-0.5",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none",
      ].join(" ")}
    >
      {/* pulsing ring */}
      <span
        aria-hidden
        className="absolute -inset-1 rounded-full bg-emerald-400/40"
        style={{ animation: "ping 2.4s cubic-bezier(0,0,0.2,1) infinite" }}
      />
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.07 0C5.47 0 .14 5.33.14 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.92 11.92 0 0 0 5.8 1.48h.01c6.6 0 11.93-5.33 11.93-11.93 0-3.19-1.24-6.19-3.48-8.43Zm-8.45 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.72.98 1-3.63-.24-.37A9.91 9.91 0 1 1 22 11.93c0 5.46-4.43 9.85-9.93 9.85Z" />
        </svg>
      </span>
      <span className="relative hidden text-sm font-semibold sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}

export default FloatingWhatsApp;
