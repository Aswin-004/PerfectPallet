"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  popular?: boolean;
}

export default function ProductCard({ product, popular }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    if (!product.inStock) return;
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="product-card group bg-white rounded-2xl overflow-hidden border border-black/[0.04] shadow-card hover:shadow-card-hover transition-all duration-350 hover:-translate-y-2">
      <Link
        href={`/product/${product.id}`}
        className="block aspect-[4/5] overflow-hidden relative bg-parchment"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.07]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-2">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] bg-white/90 text-mocha/70 px-2.5 py-1 rounded-full shadow-sm backdrop-blur-sm">
            Handmade
          </span>
          {popular && (
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] bg-terracotta text-cream px-2.5 py-1 rounded-full shadow-sm">
              Popular
            </span>
          )}
        </div>
      </Link>

      <div className="p-7 space-y-5">
        <div className="space-y-2">
          <p className="text-[0.62rem] uppercase tracking-[0.18em] text-mocha/40 font-semibold">
            {product.category}
          </p>
          <Link href={`/product/${product.id}`}>
            <h2 className="font-display text-[1.35rem] font-medium text-espresso leading-tight hover:text-terracotta transition-colors duration-200">
              {product.name}
            </h2>
          </Link>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-[1.3rem] font-medium text-terracotta block">
              ₹{product.price}
            </span>
            <span className="text-[0.65rem] text-mocha/40 tracking-wide">Ships in 2–4 days</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`text-xs font-bold px-6 py-3.5 rounded-full transition-all duration-200 tracking-wide ${
              added
                ? "bg-sage text-white"
                : product.inStock
                ? "bg-terracotta text-cream shadow-btn hover:shadow-btn-hover hover:-translate-y-0.5"
                : "bg-peach/50 text-mocha/40 cursor-not-allowed"
            }`}
          >
            {added ? "Added ✓" : product.inStock ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
}
