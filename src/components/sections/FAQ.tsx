"use client";

import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { faqs } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="FAQ"
          title={
            <>
              Questions? <span className="gradient-text">Answered.</span>
            </>
          }
          subtitle="Everything you need to know before placing your first order."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="card-surface divide-y divide-white/10 overflow-hidden rounded-2xl">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.03] sm:px-6"
                  >
                    <span className="text-sm font-medium text-white sm:text-base">
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={[
                        "inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-transform duration-300",
                        isOpen ? "rotate-45" : "rotate-0",
                      ].join(" ")}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={[
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    ].join(" ")}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-white/70 sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
