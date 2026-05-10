import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/lib/data";

export function FeaturedProducts() {
  return (
    <section id="products" className="section">
      <div className="container-page">
        <SectionTitle
          eyebrow="Featured products"
          title={
            <>
              Premium subscriptions,{" "}
              <span className="gradient-text">handpicked for you</span>
            </>
          }
          subtitle={
            <>
              The most popular AI tools, streaming platforms, and digital
              services {"\u2014"} activated in minutes, covered by warranty, and
              delivered 24/7.
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, i) => (
            <div
              key={p.id}
              className="animate-fade-up"
              style={{ animationDelay: `${80 * i}ms` }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
