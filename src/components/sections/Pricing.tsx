import SectionTitle from "@/components/ui/SectionTitle";
import PricingCard from "@/components/ui/PricingCard";
import { pricingPlans } from "@/lib/data";

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="Pricing"
          title={
            <>
              Simple pricing, <span className="gradient-text">huge value</span>
            </>
          }
          subtitle="Pick a bundle that fits your workflow. Upgrade, downgrade, or mix & match anytime."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.id}
              className="animate-fade-up"
              style={{ animationDelay: `${100 * i}ms` }}
            >
              <PricingCard plan={plan} />
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-white/55">
          All plans renew monthly. Cancel anytime. Need a custom quote?{" "}
          <a
            href="#contact"
            className="font-semibold text-white underline-offset-4 hover:underline"
          >
            Contact us
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default Pricing;
