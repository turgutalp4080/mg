import { siteConfig, whatsappUrl } from "@/lib/site";

const productLinks = [
  { label: "AI Tools", href: "#products" },
  { label: "Streaming", href: "#products" },
  { label: "Subscriptions", href: "#products" },
  { label: "Digital Services", href: "#products" },
];

const companyLinks = [
  { label: "Pricing", href: "#pricing" },
  { label: "Why us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-bg-soft/50">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 shadow-glow-violet">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 18V6l8 8 8-8v12" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/15"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.52 3.48A11.8 11.8 0 0 0 12.07 0C5.47 0 .14 5.33.14 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.92 11.92 0 0 0 5.8 1.48h.01c6.6 0 11.93-5.33 11.93-11.93 0-3.19-1.24-6.19-3.48-8.43Z" />
                </svg>
                {siteConfig.whatsapp.display}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:bg-white/10"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Products
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Company
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            {"\u00A9"} {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="flex items-center gap-4">
            <span>Instapay</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Vodafone Cash</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>USDT</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Visa</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
