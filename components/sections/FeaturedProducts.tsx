import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  const featured = products.slice(0, 3);

  return (
    <section className="py-32 md:py-44 bg-white">
      <Container>
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.28em] text-sage font-semibold mb-6 flex items-center justify-center gap-4">
            <span className="inline-block w-8 h-px bg-sage/50" />
            Our Collection
            <span className="inline-block w-8 h-px bg-sage/50" />
          </p>
          <h2 className="font-display text-[clamp(2.6rem,5vw,3.8rem)] font-light text-espresso leading-[1.06]">
            Featured <em className="italic text-sage">Pieces</em>
          </h2>
          <p className="text-[0.9rem] text-mocha/50 mt-5 max-w-sm mx-auto leading-[1.9]">
            Each one hand-made. Each one made just once.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} popular={i < 2} />
          ))}
        </div>
        <div className="text-center mt-16">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 border border-terracotta/35 text-terracotta px-10 py-4 rounded-full text-sm font-semibold tracking-[0.06em] hover:bg-terracotta hover:text-cream hover:border-terracotta hover:shadow-btn transition-all duration-200"
          >
            View All Products →
          </Link>
        </div>
      </Container>
    </section>
  );
}
