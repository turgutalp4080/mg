import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import { whyChooseUs } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="Why choose us"
          title={
            <>
              Built for <span className="gradient-text">power users</span> and
              creators
            </>
          }
          subtitle="Every detail is engineered to make your purchase smooth, safe, and unbeatable in value."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => (
            <div
              key={item.title}
              className="animate-fade-up"
              style={{ animationDelay: `${80 * i}ms` }}
            >
              <GlowCard className="h-full p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-white/5 text-2xl ring-1 ring-white/10"
                    aria-hidden
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
