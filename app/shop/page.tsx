"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/layout/Footer";
import { products } from "@/data/products";

type Filter = "all" | "keychain" | "pouch" | "custom";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "keychain", label: "Keychains" },
  { value: "pouch", label: "Pouches" },
  { value: "custom", label: "Custom" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const param = searchParams.get("category") as Filter;
  const initial: Filter = FILTERS.some((f) => f.value === param) ? param : "all";
  const [filter, setFilter] = useState<Filter>(initial);

  const filtered = useMemo(
    () =>
      filter === "all" ? products : products.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-10">
        <p className="text-xs uppercase tracking-[0.28em] text-terracotta font-semibold mb-6 flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-terracotta/40" />
          The Collection
        </p>
        <h1 className="font-display text-[clamp(2.8rem,6vw,4.2rem)] font-light text-espresso leading-[1.04] mb-4">
          Our <em className="italic text-terracotta">Pieces</em>
        </h1>
        <p className="text-[0.9rem] text-mocha/50 leading-[1.9] max-w-sm">
          Each one hand-made. No two exactly alike.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-12 flex gap-3 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-xs px-7 py-3 rounded-full border font-semibold tracking-[0.06em] transition-all duration-200 ${
              filter === f.value
                ? "bg-terracotta text-cream border-terracotta shadow-btn"
                : "border-espresso/12 text-mocha/55 bg-white hover:border-terracotta/35 hover:text-terracotta"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 px-6">
          <p className="font-display text-2xl text-mocha/35 mb-3">
            Nothing here yet
          </p>
          <p className="text-sm text-mocha/35">Try a different filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 pb-28">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} popular={i < 2} />
          ))}
        </div>
      )}

      <Footer />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <ShopContent />
    </Suspense>
  );
}
