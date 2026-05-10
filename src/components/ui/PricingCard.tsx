"use client";

import type { PricingPlan } from "@/types";
import GlowCard from "./GlowCard";
import Button from "./Button";
import { whatsappUrl } from "@/lib/site";

interface PricingCardProps {
  plan: PricingPlan;
}

const accentText: Record<NonNullable<PricingPlan["accent"]>, string> = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  pink: "text-pink-300",
};

export function PricingCard({ plan }: PricingCardProps) {
  const accent = plan.accent ?? "violet";
  const href = whatsappUrl(
    `Hi, I'd like to subscribe to the ${plan.name} plan ($${plan.price}/${plan.billing}).`,
  );

  return (
    <GlowCard
      accent={accent}
      highlight={plan.highlight}
      className={[
        "h-full p-7 sm:p-8",
        plan.highlight ? "lg:-translate-y-2 lg:scale-[1.02]" : "",
      ].join(" ")}
    >
      <div className="flex h-full flex-col">
        {plan.highlight ? (
          <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
            <span aria-hidden>{"\u2605"}</span> Most popular
          </div>
        ) : null}

        <h3 className={`text-lg font-semibold ${accentText[accent]}`}>
          {plan.name}
        </h3>
        <p className="mt-1 text-sm text-white/60">{plan.description}</p>

        <div className="mt-6 flex items-end gap-2">
          <span className="text-5xl font-extrabold tracking-tight text-white">
            ${plan.price}
          </span>
          <span className="mb-1.5 text-sm text-white/50">/{plan.billing}</span>
        </div>

        <ul className="mt-6 flex flex-col gap-3 text-sm text-white/80">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span
                className={[
                  "mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full",
                  "bg-white/5 text-xs",
                  accentText[accent],
                ].join(" ")}
                aria-hidden
              >
                {"\u2713"}
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-2">
          <Button
            as="a"
            href={href}
            target="_blank"
            rel="noreferrer"
            variant={plan.highlight ? "primary" : "ghost"}
            className="w-full"
          >
            {plan.cta}
          </Button>
        </div>
      </div>
    </GlowCard>
  );
}

export default PricingCard;
