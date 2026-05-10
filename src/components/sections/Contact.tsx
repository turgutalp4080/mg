import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import Button from "@/components/ui/Button";
import { siteConfig, whatsappUrl } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="Contact"
          title={
            <>
              Ready to upgrade?{" "}
              <span className="gradient-text">Let's talk.</span>
            </>
          }
          subtitle="Reach us on WhatsApp for instant support, custom bundles, and business inquiries."
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 lg:grid-cols-2">
          {/* WhatsApp card */}
          <GlowCard accent="lime" highlight className="p-7 sm:p-8">
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.07 0C5.47 0 .14 5.33.14 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.92 11.92 0 0 0 5.8 1.48h.01c6.6 0 11.93-5.33 11.93-11.93 0-3.19-1.24-6.19-3.48-8.43Z" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">WhatsApp</h3>
                  <p className="text-xs text-white/60">Fastest way to reach us</p>
                </div>
              </div>

              <p className="mt-5 text-sm text-white/70">
                Send us a message and we{"\u2019"}ll typically reply within a
                few minutes, day or night.
              </p>

              <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-4">
                <div className="text-xs uppercase tracking-widest text-white/50">
                  Number
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">
                  {siteConfig.whatsapp.display}
                </div>
              </div>

              <div className="mt-6">
                <Button
                  as="a"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </GlowCard>

          {/* Info card */}
          <GlowCard className="p-7 sm:p-8">
            <div className="flex h-full flex-col gap-5">
              <h3 className="text-lg font-semibold text-white">
                Support hours & more
              </h3>

              <ul className="flex flex-col gap-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 text-violet-300" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium text-white">24/7 Live Support</div>
                    <p className="text-white/60">
                      Real humans on WhatsApp every hour of every day.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 text-cyan-300" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92V21a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 1 5.18 2 2 0 0 1 3 3h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7.21 10.79a16 16 0 0 0 6 6l2.04-1.61a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .75 1Z" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium text-white">Phone / WhatsApp</div>
                    <p className="font-mono text-white/80">
                      {siteConfig.phone}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 text-pink-300" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium text-white">Email</div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-white/80 underline-offset-4 hover:text-white hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/60">
                <span className="font-semibold text-white">Tip:</span> include
                the product name & your preferred payment method in your first
                message for the fastest checkout.
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;
