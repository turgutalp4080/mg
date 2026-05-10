export type Category = "ai" | "streaming" | "subscription" | "service";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number; // in USD
  billing: "month" | "year" | "one-time";
  features: string[];
  badge?: string;
  accent?: "violet" | "cyan" | "pink" | "lime";
  icon: string; // emoji / glyph for lightweight UI
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  billing: "month" | "year";
  description: string;
  features: string[];
  highlight?: boolean;
  accent?: "violet" | "cyan" | "pink";
  cta: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  account: string;
  note?: string;
  accent: "violet" | "cyan" | "pink" | "lime";
  icon: string;
}

export interface FAQItem {
  q: string;
  a: string;
}
