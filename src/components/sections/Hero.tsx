import Button from "@/components/ui/Button";
import { whatsappUrl, siteConfig } from "@/lib/site";

const stats = [
  { value: "10K+", label: "Happy customers" },
  { value: "50+", label: "Digital services" },
  { value: "24/7", label: "Live support" },
  { value: "4.9\u2605", label: "Verified rating" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-28 sm:pt-32"
    >
      {/* Decorative orbs + grid */}
      <div className="orb bg-violet-600 h-80 w-80 -left-20 top-10" aria-hidden />
      <div className="orb bg-cyan-500 h-96 w-96 -right-24 top-40" aria-hidden />
      <div className="orb bg-pink-500 h-72 w-72 left-1/2 top-96 -translate-x-1/2" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-70" aria-hidden />

      <div className="container-page relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center animate-fade-up">
          <span className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            Trusted premium digital marketplace
          </span>

          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Premium Digital Subscriptions,{" "}
            <span className="gradient-text">Instantly Delivered</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base text-white/70 sm:text-lg">
            AI tools, streaming services, and productivity subscriptions{" "}
            {"\u2014"} at unbeatable prices starting from{" "}
            <span className="font-semibold text-white">just $7</span>. Fast,
            safe, and backed by full warranty.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button
              as="a"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              size="lg"
            >
              Order on WhatsApp
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Button>
            <Button as="a" href="#products" variant="ghost" size="lg">
              Browse products
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Instant delivery
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Warranty included
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Secure payments
            </span>
          </div>
        </div>

        {/* Stats row */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="card-surface rounded-2xl p-5 text-center animate-fade-up"
              style={{ animationDelay: `${120 * (i + 1)}ms` }}
            >
              <div className="text-2xl font-bold gradient-text sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Contact pill */}
        <div className="mt-10 flex justify-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur hover:bg-white/10"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.52 3.48A11.8 11.8 0 0 0 12.07 0C5.47 0 .14 5.33.14 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.92 11.92 0 0 0 5.8 1.48h.01c6.6 0 11.93-5.33 11.93-11.93 0-3.19-1.24-6.19-3.48-8.43Zm-8.45 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.72.98 1-3.63-.24-.37A9.91 9.91 0 1 1 22 11.93c0 5.46-4.43 9.85-9.93 9.85Z" />
              </svg>
            </span>
            <span>
              WhatsApp:{" "}
              <span className="font-semibold text-white">
                {siteConfig.whatsapp.display}
              </span>
            </span>
            <span className="transition-transform group-hover:translate-x-0.5">
              {"\u2192"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
