import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme palette
        bg: {
          DEFAULT: "#05070d",
          soft: "#0a0d16",
          card: "#0f1220",
          elevated: "#141827",
        },
        // Neon accents
        neon: {
          cyan: "#22d3ee",
          violet: "#8b5cf6",
          pink: "#ec4899",
          lime: "#a3e635",
        },
        brand: {
          DEFAULT: "#7c3aed",
          foreground: "#ffffff",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 32px rgba(139, 92, 246, 0.35), 0 0 8px rgba(34, 211, 238, 0.25)",
        "glow-cyan": "0 0 24px rgba(34, 211, 238, 0.45)",
        "glow-violet": "0 0 24px rgba(139, 92, 246, 0.45)",
        "glow-pink": "0 0 24px rgba(236, 72, 153, 0.45)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at top, rgba(124,58,237,0.18), transparent 60%), radial-gradient(ellipse at bottom, rgba(34,211,238,0.12), transparent 60%)",
        "hero-orb":
          "radial-gradient(circle at 30% 30%, rgba(139,92,246,0.35), transparent 60%), radial-gradient(circle at 70% 70%, rgba(34,211,238,0.25), transparent 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        "fade-in": "fadeIn 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSlow: {
          "0%,100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
