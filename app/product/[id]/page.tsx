"use client";
import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import QtyControl from "@/components/QtyControl";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/config";

const TRUST = [
  { icon: "🧵", label: "Handmade with care" },
  { icon: "🌿", label: "Pet-safe materials" },
  { icon: "📦", label: "Ships in 2–4 days" },
];

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = products.find((p) => p.id === params.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  if (!product) notFound();

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi, I want to order ${product.name} (₹${product.price})`
  )}`;

  const customUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to discuss a custom order."
  )}`;

  function handleAddToCart() {
    addToCart(product!, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
        {/* Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] relative shadow-card-hover border border-black/[0.04]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <span className="absolute top-4 left-4 text-[0.65rem] font-bold uppercase tracking-[0.14em] bg-white/90 text-mocha/70 px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm">
            Handmade
          </span>
        </div>

        {/* Content */}
        <div className="md:pt-6 flex flex-col gap-7">
          <Link
            href="/shop"
            className="text-xs text-mocha/40 hover:text-terracotta flex items-center gap-1.5 transition-colors duration-200 tracking-[0.08em] uppercase w-fit"
          >
            ← Back to shop
          </Link>

          {/* Title + price */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-terracotta font-semibold">
              {product.category}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.2rem)] font-light text-espresso leading-[1.04]">
              {product.name}
            </h1>
            <p className="font-display text-[2rem] font-medium text-terracotta leading-none">
              ₹{product.price}
            </p>
            <p className="text-[0.82rem] text-mocha/45 italic leading-relaxed">
              Made with love for your pet — every detail by hand.
            </p>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-3">
            {TRUST.map(({ icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 text-[0.75rem] font-semibold text-mocha/60 bg-parchment px-4 py-2 rounded-full border border-espresso/6 tracking-wide"
              >
                <span>{icon}</span>
                {label}
              </span>
            ))}
          </div>

          <div className="h-px bg-espresso/6" />

          {/* Description */}
          <p className="text-[0.92rem] leading-[1.9] text-mocha/60">
            {product.description}
          </p>

          {/* Quantity + urgency */}
          <div className="space-y-3">
            <div className="flex items-center gap-5">
              <span className="text-xs text-mocha/40 uppercase tracking-[0.16em] font-semibold">
                Quantity
              </span>
              <QtyControl
                qty={qty}
                onIncrease={() => setQty((q) => q + 1)}
                onDecrease={() => setQty((q) => Math.max(1, q - 1))}
              />
            </div>
            <p className="text-[0.72rem] text-terracotta/70 font-semibold tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta/60 inline-block" />
              Limited handmade pieces — order yours today
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-5 rounded-full text-sm font-bold tracking-[0.06em] transition-all duration-200
                hover:-translate-y-0.5 active:translate-y-0 ${
                  added
                    ? "bg-sage text-white shadow-[0_4px_20px_rgba(157,196,176,0.4)]"
                    : product.inStock
                    ? "bg-terracotta text-cream shadow-btn hover:shadow-btn-hover"
                    : "bg-parchment text-mocha/35 cursor-not-allowed"
                }`}
            >
              {added
                ? "Added to Cart ✓"
                : product.inStock
                ? "Add to Cart"
                : "Out of Stock"}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-full text-sm font-semibold tracking-[0.06em] border border-sage/35 text-sage flex items-center justify-center gap-2 hover:bg-sage/8 hover:border-sage/55 transition-all duration-200"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>

            <a
              href={customUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-[0.78rem] text-mocha/45 hover:text-terracotta transition-colors duration-200 tracking-wide pt-1"
            >
              Need something custom? Chat with us →
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
