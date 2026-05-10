# MG Store — Premium Digital Subscriptions & Services

A modern, dark-themed, production-ready storefront for selling **digital subscriptions**, **AI tools**, **streaming services**, and **digital services**. Built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **TypeScript**.

Premium UI with neon accents, glowing cards, smooth animations, a floating WhatsApp button, copyable payment details, animated FAQ, and full SEO metadata. 100% responsive from mobile to ultrawide.

---

## Features

- Hero with animated orbs, grid background, and live stats
- Featured products grid (8 items, configurable)
- Pricing section with highlighted plan and animated gradient border
- "Why Choose Us" value cards
- Payment methods with **copy-to-clipboard** and toast notifications
  - Instapay, Vodafone Cash, USDT (TRC20), Visa / Mastercard
- Animated FAQ accordion
- Contact section with WhatsApp CTA
- Floating WhatsApp button (appears on scroll)
- Sticky navbar with mobile menu
- Dark theme with neon glow effects, smooth hover animations
- SEO metadata, `sitemap.xml`, `robots.txt`
- Reusable `Button`, `GlowCard`, `SectionTitle`, `ToastProvider` primitives
- Admin-ready data layer: edit products, pricing, and payments in one file

---

## Tech Stack

| Area      | Choice                      |
| --------- | --------------------------- |
| Framework | Next.js 14 (App Router)     |
| Language  | TypeScript 5                |
| Styling   | Tailwind CSS 3              |
| Font      | Inter via `next/font`       |
| Icons     | Inline SVG (zero runtime)   |

---

## Getting Started

### Prerequisites

- Node.js 18.17+ (or 20+)
- npm / pnpm / yarn

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
mg/
├── public/
│   └── favicon.svg                      # brand gradient favicon
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # root layout + SEO metadata + ToastProvider
│   │   ├── page.tsx                     # landing page (composes sections)
│   │   ├── globals.css                  # tailwind + dark theme + neon effects
│   │   ├── sitemap.ts                   # SEO sitemap
│   │   └── robots.ts                    # SEO robots
│   ├── components/
│   │   ├── ui/                          # reusable UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── GlowCard.tsx             # interactive spotlight card
│   │   │   ├── SectionTitle.tsx
│   │   │   ├── ToastProvider.tsx        # useToast() hook + viewport
│   │   │   ├── ProductCard.tsx
│   │   │   └── PricingCard.tsx
│   │   ├── sections/                    # landing page sections
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── FeaturedProducts.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── WhyChooseUs.tsx
│   │   │   ├── PaymentMethods.tsx       # copy-to-clipboard + toasts
│   │   │   ├── FAQ.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   └── FloatingWhatsApp.tsx         # floating CTA button
│   ├── lib/
│   │   ├── site.ts                      # site config (brand, phone, whatsapp)
│   │   └── data.ts                      # products, pricing, payments, FAQs
│   └── types/index.ts
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## Customization

### 1. Brand & Contact Info

Edit `src/lib/site.ts`:

```ts
export const siteConfig = {
  name: "MG Store",
  tagline: "Premium Digital Subscriptions & Services",
  url: "https://your-domain.com",
  phone: "0100449850",
  whatsapp: {
    number: "201004498500",  // international format, no +
    display: "0100449850",
    message: "Hello MG Store, ...",
  },
  email: "support@your-domain.com",
  // ...
};
```

### 2. Products, Pricing, Payments, FAQs

Edit `src/lib/data.ts` — each entry is typed (see `src/types/index.ts`).

```ts
// Add a new product
{
  id: "new-product",
  name: "Awesome Service",
  category: "ai",         // "ai" | "streaming" | "subscription" | "service"
  description: "...",
  price: 12,
  billing: "month",
  features: ["Feature 1", "Feature 2"],
  accent: "violet",       // "violet" | "cyan" | "pink" | "lime"
  icon: "\u2728",
}
```

### 3. Payment Details

Update `paymentMethods` in `src/lib/data.ts` with your real handles, wallet, and numbers. The **Copy** button will automatically copy the `account` field.

### 4. Colors / Theme

Customize the palette in `tailwind.config.ts` under `theme.extend.colors`. The neon gradient used in `.gradient-text` and buttons is defined in `src/app/globals.css`.

### 5. SEO

- Update `siteConfig.url` for correct Open Graph & canonical URLs.
- Metadata is configured in `src/app/layout.tsx`.
- A `sitemap.xml` and `robots.txt` are generated automatically.

---

## Deployment

### Vercel (recommended)

```bash
# Push to a Git repo, then import at https://vercel.com/new
# Or with Vercel CLI:
npx vercel
```

### Other platforms

Any Node.js host that supports Next.js 14 will work (Netlify, Cloudflare Pages, Railway, self-hosted Docker). Build with `npm run build` and start with `npm run start`.

---

## Accessibility & Performance

- Respects `prefers-reduced-motion` — animations are disabled for users who prefer less motion.
- Semantic HTML with ARIA attributes on interactive elements.
- All decorative elements use `aria-hidden`.
- Inline SVG icons, no icon-font overhead.
- Inter loaded via `next/font` with `display: swap` for fast LCP.
- Tailwind's JIT keeps the CSS bundle minimal.

---

## License

MIT — use it, modify it, make it yours.
