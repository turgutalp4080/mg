"use client";

import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import { useToast } from "@/components/ui/ToastProvider";
import { paymentMethods } from "@/lib/data";

const accentText = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  pink: "text-pink-300",
  lime: "text-lime-300",
} as const;

const accentRing = {
  violet: "ring-violet-500/30",
  cyan: "ring-cyan-500/30",
  pink: "ring-pink-500/30",
  lime: "ring-lime-500/30",
} as const;

export function PaymentMethods() {
  const { toast } = useToast();
  const [copied, setCopied] = useState<string | null>(null);

  const onCopy = async (id: string, name: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      toast({
        title: `${name} copied`,
        description: "Payment info copied to your clipboard.",
        variant: "success",
      });
      window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1800);
    } catch {
      toast({
        title: "Copy failed",
        description: "Please select and copy manually.",
        variant: "error",
      });
    }
  };

  return (
    <section id="payments" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="Payment methods"
          title={
            <>
              Pay your way, <span className="gradient-text">securely</span>
            </>
          }
          subtitle="Choose from multiple trusted payment options. Tap the copy button to grab payment details instantly."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {paymentMethods.map((m, i) => (
            <div
              key={m.id}
              className="animate-fade-up"
              style={{ animationDelay: `${90 * i}ms` }}
            >
              <GlowCard accent={m.accent} className="h-full p-6">
                <div className="flex h-full flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={[
                        "flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xl ring-1",
                        accentRing[m.accent],
                      ].join(" ")}
                      aria-hidden
                    >
                      {m.icon}
                    </div>
                    <div>
                      <h3
                        className={`text-base font-semibold ${accentText[m.accent]}`}
                      >
                        {m.name}
                      </h3>
                      {m.note ? (
                        <p className="text-xs text-white/55">{m.note}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-1 rounded-xl border border-white/10 bg-black/30 p-3">
                    <p className="break-all font-mono text-sm text-white/90">
                      {m.account}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCopy(m.id, m.name, m.account)}
                    className={[
                      "mt-auto inline-flex items-center justify-center gap-2",
                      "rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white",
                      "transition-all duration-200 hover:bg-white/10 hover:border-white/20 active:scale-[0.99]",
                    ].join(" ")}
                    aria-label={`Copy ${m.name} details`}
                  >
                    {copied === m.id ? (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        Copy details
                      </>
                    )}
                  </button>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-white/50">
          After payment, send your receipt on WhatsApp to receive your
          subscription instantly.
        </p>
      </div>
    </section>
  );
}

export default PaymentMethods;
