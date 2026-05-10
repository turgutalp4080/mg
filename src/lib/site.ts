/**
 * Central site configuration. Update contact info, brand, and URLs here.
 */
export const siteConfig = {
  name: "MG Store",
  tagline: "Premium Digital Subscriptions & Services",
  description:
    "MG Store offers premium digital subscriptions, AI tools, streaming services, and digital solutions at unbeatable prices starting from just $7.",
  url: "https://mg-store.example.com",
  locale: "en",
  // Contact
  phone: "0100449850",
  whatsapp: {
    number: "201004498500", // international format (without +)
    display: "0100449850",
    message: "Hello MG Store, I'd like to know more about your services.",
  },
  email: "support@mg-store.example.com",
  // Social
  social: {
    instagram: "#",
    telegram: "#",
    facebook: "#",
  },
  // Navigation
  nav: [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Pricing", href: "#pricing" },
    { label: "Payments", href: "#payments" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Build a WhatsApp click-to-chat URL with a prefilled message. */
export function whatsappUrl(message?: string) {
  const text = encodeURIComponent(message ?? siteConfig.whatsapp.message);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}
