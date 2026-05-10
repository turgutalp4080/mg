"use client";

import type { Product } from "@/types";
import GlowCard from "./GlowCard";
import Button from "./Button";
import { whatsappUrl } from "@/lib/site";

interface ProductCardProps {
  product: Product;
}

const accentText: Record<NonNullable<Product["accent"]>, string> = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  pink: "text-pink-300",
  lime: "text-lime-300",
};

const accentRing: Record<NonNullable<Product["accent"]>, string> = {
  violet: "ring-violet-500/30",
  cyan: "ring-cyan-500/30",
  pink: "ring-pink-500/30",
  lime: "ring-lime-500/30",
};

const categoryLabel: Record<Product["category"], string> = {
  ai: "AI Tool",
  streaming: "Streaming",
  subscription: "Subscription",
  service: "Digital Service",
};

export function ProductCard({ product }: ProductCardProps) {
  const accent = product.accent ?? "violet";
  const href = whatsappUrl(
    `Hi, I'd like to order ${product.name} ($${product.price}/${product.billing}).`,
  );

  return (
    <GlowCard accent={accent} className="h-full p-6 sm:p-7">
      <div className="flex h-full flex-col gap-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div
            className={[
              "flex h-12 w-12 items-center justify-center rounded-xl",
              "bg-white/5 ring-1",
              accentRing[accent],
              "text-2xl",
            ].join(" ")}
            aria-hidden
          >
            {product.icon}
          </div>

          {product.badge ? (
            <span
              className={[
                "rounded-full border border-white/10 bg-white/5 px-3 py-1",
                "text-[10px] font-semibold uppercase tracking-widest",
                accentText[accent],
              ].join(" ")}
            >
              {product.badge}
            </span>
          ) : (
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white/50">
              {categoryLabel[product.category]}
            </span>
          )}
        </div>

        {/* Body */}
        <div>
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/65">
            {product.description}
          </p>
        </div>

        <ul className="flex flex-col gap-2 text-sm text-white/75">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span
                className={[
                  "inline-flex h-5 w-5 flex-none items-center justify-center rounded-full",
                  "bg-white/5 text-xs",
                  accentText[accent],
                ].join(" ")}
                aria-hidden
              >
                {"\u2713"}
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="text-2xl font-bold text-white">
              ${product.price}
              <span className="ml-1 text-sm font-medium text-white/50">
                /{product.billing}
              </span>
            </div>
          </div>

          <Button
            as="a"
            href={href}
            target="_blank"
            rel="noreferrer"
            size="sm"
            variant="primary"
          >
            Buy now
          </Button>
        </div>
      </div>
    </GlowCard>
  );
}

export default ProductCard;
