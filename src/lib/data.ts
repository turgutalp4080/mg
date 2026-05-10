import type { FAQItem, PaymentMethod, PricingPlan, Product } from "@/types";

/**
 * Featured products displayed on the landing page.
 * Prices are in USD, starting from $7 per the store's baseline.
 */
export const products: Product[] = [
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    category: "ai",
    description:
      "Access GPT-4o, advanced reasoning, image generation, and priority availability.",
    price: 9,
    billing: "month",
    features: ["GPT-4o access", "Faster responses", "Image generation"],
    badge: "Popular",
    accent: "violet",
    icon: "\u2728",
  },
  {
    id: "midjourney",
    name: "Midjourney Pro",
    category: "ai",
    description:
      "Industry-leading AI image generation with fast hours and stealth mode.",
    price: 15,
    billing: "month",
    features: ["Fast GPU hours", "Stealth mode", "Commercial license"],
    accent: "pink",
    icon: "\uD83C\uDFA8",
  },
  {
    id: "netflix",
    name: "Netflix Premium",
    category: "streaming",
    description:
      "4K Ultra HD streaming on all your devices with premium quality and no ads.",
    price: 7,
    billing: "month",
    features: ["4K UHD", "Multiple profiles", "Download offline"],
    badge: "From $7",
    accent: "pink",
    icon: "\uD83C\uDFAC",
  },
  {
    id: "spotify",
    name: "Spotify Premium",
    category: "streaming",
    description:
      "Ad-free music, offline listening, and high-quality audio on any device.",
    price: 8,
    billing: "month",
    features: ["Ad-free", "Offline mode", "Hi-fi audio"],
    accent: "lime",
    icon: "\uD83C\uDFB5",
  },
  {
    id: "canva-pro",
    name: "Canva Pro",
    category: "subscription",
    description:
      "Unlock premium templates, brand kits, background remover, and magic tools.",
    price: 10,
    billing: "month",
    features: ["Premium templates", "Brand kits", "Magic resize"],
    accent: "cyan",
    icon: "\uD83C\uDFA8",
  },
  {
    id: "youtube-premium",
    name: "YouTube Premium",
    category: "streaming",
    description:
      "Ad-free YouTube, background play, and YouTube Music Premium included.",
    price: 9,
    billing: "month",
    features: ["No ads", "Background play", "YouTube Music"],
    accent: "pink",
    icon: "\u25B6\uFE0F",
  },
  {
    id: "claude-pro",
    name: "Claude Pro",
    category: "ai",
    description:
      "Anthropic's advanced AI assistant with 5x usage and early feature access.",
    price: 18,
    billing: "month",
    features: ["Priority access", "Longer context", "Early features"],
    accent: "violet",
    icon: "\uD83E\uDDE0",
  },
  {
    id: "vpn-service",
    name: "Premium VPN",
    category: "service",
    description:
      "Secure, fast VPN with global servers, strict no-logs policy, and kill-switch.",
    price: 7,
    billing: "month",
    features: ["Global servers", "No logs", "Kill-switch"],
    accent: "cyan",
    icon: "\uD83D\uDEE1\uFE0F",
  },
];

/**
 * Pricing tiers for bundle packs.
 */
export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 7,
    billing: "month",
    description: "Perfect for trying a single premium subscription.",
    features: [
      "1 digital subscription",
      "Instant delivery",
      "Email support",
      "30-day warranty",
    ],
    accent: "cyan",
    cta: "Get Starter",
  },
  {
    id: "pro",
    name: "Pro Bundle",
    price: 19,
    billing: "month",
    description: "Most popular pack for power users and creators.",
    features: [
      "3 premium subscriptions",
      "Priority delivery",
      "24/7 WhatsApp support",
      "60-day warranty",
      "Exclusive discounts",
    ],
    highlight: true,
    accent: "violet",
    cta: "Get Pro",
  },
  {
    id: "ultimate",
    name: "Ultimate",
    price: 39,
    billing: "month",
    description: "All-in-one access for teams and studios.",
    features: [
      "6 premium subscriptions",
      "Dedicated account manager",
      "Instant 24/7 support",
      "Full warranty",
      "Custom bundles",
    ],
    accent: "pink",
    cta: "Get Ultimate",
  },
];

/**
 * Accepted payment methods with copy-to-clipboard account values.
 */
export const paymentMethods: PaymentMethod[] = [
  {
    id: "instapay",
    name: "Instapay",
    account: "mgstore@instapay",
    note: "Send to our Instapay handle",
    accent: "violet",
    icon: "\u26A1",
  },
  {
    id: "vodafone-cash",
    name: "Vodafone Cash",
    account: "0100449850",
    note: "Send to this Vodafone Cash number",
    accent: "pink",
    icon: "\uD83D\uDCF1",
  },
  {
    id: "usdt",
    name: "USDT (TRC20)",
    account: "TXyZabcDEF1234567890USDTWalletAddr",
    note: "TRC20 network only",
    accent: "lime",
    icon: "\u20BF",
  },
  {
    id: "visa",
    name: "Visa / Mastercard",
    account: "Contact us for card checkout link",
    note: "Secure checkout link on request",
    accent: "cyan",
    icon: "\uD83D\uDCB3",
  },
];

/**
 * Frequently asked questions.
 */
export const faqs: FAQItem[] = [
  {
    q: "How fast is delivery after payment?",
    a: "Most subscriptions are delivered within 5\u201330 minutes after payment confirmation. Complex services may take up to 2 hours.",
  },
  {
    q: "Are the subscriptions legit and safe?",
    a: "Yes. We only deliver legitimate, working accounts and activations. Every order comes with a warranty and full WhatsApp support.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Instapay, Vodafone Cash, USDT (TRC20), and Visa/Mastercard. All payments are processed securely.",
  },
  {
    q: "Can I get a refund if something goes wrong?",
    a: "Absolutely. If we cannot deliver your order or you face a verified issue within the warranty period, we offer a full replacement or refund.",
  },
  {
    q: "Do you offer custom bundles or business plans?",
    a: "Yes. Send us a WhatsApp message with your requirements and we will build a custom bundle for you or your team.",
  },
  {
    q: "Prices start from $7 \u2014 is this per month?",
    a: "Yes, our entry subscriptions start at $7 / month. Bundles and annual plans offer significant discounts.",
  },
];

/**
 * \"Why choose us\" value proposition items.
 */
export const whyChooseUs = [
  {
    title: "Instant Delivery",
    description:
      "Automated flow delivers most subscriptions within minutes, 24/7.",
    icon: "\u26A1",
  },
  {
    title: "Best Prices",
    description:
      "Premium services starting from just $7 \u2014 unbeatable in the market.",
    icon: "\uD83D\uDCB0",
  },
  {
    title: "Warranty Included",
    description:
      "Every order is covered by our replacement guarantee for peace of mind.",
    icon: "\uD83D\uDEE1\uFE0F",
  },
  {
    title: "24/7 Support",
    description:
      "Real humans on WhatsApp, ready to help you any hour of any day.",
    icon: "\uD83D\uDCAC",
  },
  {
    title: "Secure Payments",
    description:
      "Pay safely via Instapay, Vodafone Cash, USDT, or Visa/Mastercard.",
    icon: "\uD83D\uDD12",
  },
  {
    title: "Trusted by Thousands",
    description:
      "Thousands of happy customers, verified reviews, long-term reputation.",
    icon: "\u2B50",
  },
] as const;
