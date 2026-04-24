# PurrfectPalette Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Surgically refactor the existing Next.js + Tailwind project into a clean, production-ready premium catalog with organized folder structure, homepage sections, a new `/product/[id]` route, WhatsApp secondary CTA, and a new About page — while keeping cart and checkout intact.

**Architecture:** Option A — surgical refactor. Keep what works (fonts, Tailwind palette, CartContext, cart/checkout pages, ProductCard design). Strip out the flat component structure, reorganize into `layout/` and `sections/` subfolders, migrate JSON data to TypeScript, and add the missing pages and homepage sections. The product detail route moves from `/shop/[id]` to `/product/[id]`.

**Tech Stack:** Next.js 14 App Router, Tailwind CSS, TypeScript, Cormorant Garamond + Nunito (Google Fonts), CartContext (React Context)

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Modify | `lib/config.ts` | Add `whatsappNumber` placeholder |
| Modify | `types/product.ts` | Add `'custom'` to category union |
| Create | `data/products.ts` | Typed products array (replaces products.json) |
| Create | `components/layout/Container.tsx` | Reusable max-w-6xl wrapper |
| Create | `components/layout/Navbar.tsx` | Sticky nav with Home/Shop/About + cart badge |
| Create | `components/layout/Footer.tsx` | Brand footer with nav links |
| Modify | `app/layout.tsx` | Update Navbar import path |
| Modify | `app/cart/page.tsx` | Update Footer import path |
| Modify | `components/ProductCard.tsx` | Link to `/product/` not `/shop/` |
| Create | `components/sections/Hero.tsx` | Split hero: text-left, mosaic-right |
| Create | `components/sections/FeaturedProducts.tsx` | 3-col product spotlight grid |
| Create | `components/sections/Story.tsx` | Centered brand narrative, parchment bg |
| Create | `components/sections/Categories.tsx` | 3 narrative category cards |
| Create | `components/sections/CTA.tsx` | Full-width WhatsApp strip, espresso bg |
| Rewrite | `app/page.tsx` | Compose all sections + Footer |
| Rewrite | `app/shop/page.tsx` | Add `custom` filter + useSearchParams + layout/ imports |
| Create | `app/product/[id]/page.tsx` | Product detail with Add to Cart + WhatsApp CTA |
| Create | `app/about/page.tsx` | Brand story, process steps, values strip |
| Delete | `app/shop/[id]/page.tsx` | Replaced by `/product/[id]` |
| Delete | `data/products.json` | Replaced by `data/products.ts` |
| Delete | `components/Navbar.tsx` | Replaced by `components/layout/Navbar.tsx` |
| Delete | `components/Footer.tsx` | Replaced by `components/layout/Footer.tsx` |

---

## Task 1: Foundation — Config, Types, and Data

**Files:**
- Modify: `lib/config.ts`
- Modify: `types/product.ts`
- Create: `data/products.ts`

- [ ] **Step 1: Update `lib/config.ts` — add whatsappNumber**

Replace the entire file with:

```ts
export const SITE_CONFIG = {
  name: "PurrfectPalette",
  tagline: "Handmade with love, for the ones you adore",
  description: "Cute handmade pet accessories — crafted with care, shipped with love.",
  instagram: "",
  whatsappNumber: "PLACEHOLDER", // Replace with your number e.g. "919999999999"
};
```

- [ ] **Step 2: Update `types/product.ts` — add 'custom' category**

Replace the entire file with:

```ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "pouch" | "keychain" | "custom";
  inStock: boolean;
  image: string;
  emoji: string;
  gradientFrom: string;
  gradientTo: string;
  tags?: string[];
}
```

- [ ] **Step 3: Create `data/products.ts`**

Create the file with all 9 existing products migrated verbatim from `products.json`, plus 2 new `custom` products:

```ts
import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "keychain-pink-mandala",
    name: "Blossom Mandala Keychain",
    price: 50,
    image: "/images/keychain-pink-mandala.jpg",
    description:
      "Hand-painted mandala on a round wooden disc, featuring concentric rings of crimson and blush dots on a rich black base. Each piece is unique — no two are exactly alike.",
    category: "keychain",
    inStock: true,
    emoji: "🎨",
    gradientFrom: "#FDE8E4",
    gradientTo: "#E8A598",
    tags: ["Hand-painted", "Wooden base", "Silver ring", "One-of-a-kind"],
  },
  {
    id: "keychain-vet-portrait",
    name: "Custom Portrait Keychain",
    price: 50,
    image: "/images/keychain-vet-portrait.jpg",
    description:
      "A personalised illustrated keychain painted on natural wood. Captures a likeness with playful detail — perfect as a gift for someone special.",
    category: "keychain",
    inStock: true,
    emoji: "🖼️",
    gradientFrom: "#FEF3C7",
    gradientTo: "#FDE68A",
    tags: ["Personalised", "Wooden base", "Illustrated", "Gift-ready"],
  },
  {
    id: "keychain-purple-mandala",
    name: "Violet Bloom Mandala",
    price: 50,
    image: "/images/keychain-purple-mandala.jpg",
    description:
      "Intricate dot mandala in violet, gold, and silver on a polished black disc. The metallic accents catch the light beautifully.",
    category: "keychain",
    inStock: true,
    emoji: "✨",
    gradientFrom: "#EDE9FE",
    gradientTo: "#C4B5FD",
    tags: ["Metallic accents", "Wooden base", "Silver ring", "Mandala art"],
  },
  {
    id: "keychain-botanical",
    name: "Garden Abstract Keychain",
    price: 50,
    image: "/images/keychain-botanical.jpg",
    description:
      "Bold botanical abstraction in red and forest green on a painted wood square. Inspired by wildflower forms and modern art.",
    category: "keychain",
    inStock: true,
    emoji: "🌿",
    gradientFrom: "#DCFCE7",
    gradientTo: "#BBF7D0",
    tags: ["Abstract art", "Square shape", "Painted wood", "Bold palette"],
  },
  {
    id: "keychain-koi",
    name: "Pisces Koi Keychain",
    price: 50,
    image: "/images/keychain-koi.jpg",
    description:
      "Two detailed koi fish swirl in a circle of sage green, hand-painted on a dark wooden disc. A meaningful piece for water signs and nature lovers.",
    category: "keychain",
    inStock: true,
    emoji: "🐟",
    gradientFrom: "#D1FAE5",
    gradientTo: "#6EE7B7",
    tags: ["Zodiac theme", "Round disc", "Sage green", "Detailed linework"],
  },
  {
    id: "keychain-crimson-mandala",
    name: "Crimson Dot Mandala",
    price: 50,
    image: "/images/keychain-crimson-mandala.jpg",
    description:
      "Rich crimson dome dots arranged in a radial mandala pattern with delicate white dotwork. Classic, striking, and deeply handcrafted.",
    category: "keychain",
    inStock: true,
    emoji: "🔴",
    gradientFrom: "#FEE2E2",
    gradientTo: "#FECACA",
    tags: ["Dot art", "Black base", "White accents", "Round disc"],
  },
  {
    id: "keychain-tom-jerry",
    name: "Character Duo Keychain",
    price: 50,
    image: "/images/keychain-tom-jerry.jpg",
    description:
      "A pair of hand-painted character keychains — Tom on a lavender square, Jerry on a sky-blue circle. The perfect matching set for best friends.",
    category: "keychain",
    inStock: true,
    emoji: "🐭",
    gradientFrom: "#E0E7FF",
    gradientTo: "#BAE6FD",
    tags: ["Set of 2", "Hand-painted", "Mix of shapes", "Gift-ready"],
  },
  {
    id: "pouch-canvas-monogram",
    name: "Personalised Canvas Pouch",
    price: 80,
    image: "/images/pouch-canvas-monogram.jpg",
    description:
      "Natural linen canvas pouch hand-painted with your initial and name inside a delicate floral wreath. Made to order — fully personalised.",
    category: "pouch",
    inStock: true,
    emoji: "👜",
    gradientFrom: "#FEF9C3",
    gradientTo: "#FEF08A",
    tags: ["Personalised", "Linen canvas", "Zip closure", "Made to order"],
  },
  {
    id: "pouch-cherry",
    name: "Cherry Bow Zipper Pouch",
    price: 80,
    image: "/images/pouch-cherry.jpg",
    description:
      "Soft canvas pouch scattered with hand-painted cherries and ribbon bows on a cream base. Roomy enough for essentials, sweet enough to live on your desk.",
    category: "pouch",
    inStock: true,
    emoji: "🍒",
    gradientFrom: "#FFF1F2",
    gradientTo: "#FFE4E6",
    tags: ["Fabric", "Zip closure", "Cherry print", "Everyday carry"],
  },
  {
    id: "custom-pet-portrait",
    name: "Custom Pet Portrait Keychain",
    price: 120,
    image: "/images/keychain-vet-portrait.jpg",
    description:
      "Send us a photo of your pet and we'll paint their portrait on a wooden keychain disc. Fully custom, completely one-of-a-kind. The perfect personalised gift.",
    category: "custom",
    inStock: true,
    emoji: "🐾",
    gradientFrom: "#FEF3E8",
    gradientTo: "#F0DDD0",
    tags: ["Send your photo", "Fully custom", "Wooden base", "Unique gift"],
  },
  {
    id: "custom-name-pouch",
    name: "Personalised Name Pouch",
    price: 150,
    image: "/images/pouch-canvas-monogram.jpg",
    description:
      "A canvas pouch personalised entirely to you — your name, your colours, your motif. Tell us what you have in mind and we'll bring it to life.",
    category: "custom",
    inStock: true,
    emoji: "✍️",
    gradientFrom: "#EDE9FE",
    gradientTo: "#DDD6FE",
    tags: ["Fully custom", "Your design", "Linen canvas", "Made to order"],
  },
];
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
cd /c/Users/Aswin-pc/Desktop/Project/Shree && npx tsc --noEmit
```

Expected: no errors related to the type or data files.

- [ ] **Step 5: Commit**

```bash
git add lib/config.ts types/product.ts data/products.ts
git commit -m "feat: add whatsappNumber config, custom category type, migrate products to .ts"
```

---

## Task 2: Layout Components (Container, Navbar, Footer)

**Files:**
- Create: `components/layout/Container.tsx`
- Create: `components/layout/Navbar.tsx`
- Create: `components/layout/Footer.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/cart/page.tsx`

- [ ] **Step 1: Create `components/layout/Container.tsx`**

```tsx
export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-6xl mx-auto px-4 ${className ?? ""}`}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/layout/Navbar.tsx`**

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-5 md:px-16 bg-parchment/90 backdrop-blur-xl border-b border-black/5 h-[68px]">
      <Link
        href="/"
        className="font-display text-2xl font-medium tracking-[0.01em] text-gray-800"
      >
        {SITE_CONFIG.name}
      </Link>

      <div className="flex items-center gap-4 md:gap-7">
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`hidden md:block text-sm tracking-wide transition-colors duration-200 ${
              href === "/"
                ? pathname === "/"
                  ? "text-gray-800 font-medium"
                  : "text-gray-500 hover:text-gray-800"
                : pathname.startsWith(href)
                ? "text-gray-800 font-medium"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {label}
          </Link>
        ))}

        <Link
          href="/cart"
          className="relative flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-black/5 hover:bg-peach/50 transition-all duration-200"
        >
          <BagIcon />
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <span className="flex items-center justify-center w-[18px] h-[18px] rounded-full bg-terracotta text-cream text-[0.65rem] font-semibold leading-none">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

function BagIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
```

- [ ] **Step 3: Create `components/layout/Footer.tsx`**

```tsx
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-espresso text-parchment/60 px-5 md:px-16 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="font-display text-xl font-normal text-parchment tracking-wide block mb-1">
            {SITE_CONFIG.name}
          </span>
          <span className="text-xs tracking-wide">{SITE_CONFIG.tagline}</span>
        </div>
        <nav className="flex gap-6 text-sm">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-parchment transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Update `app/layout.tsx` — switch Navbar import to layout/**

Replace only the Navbar import line. The full file should be:

```tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/layout/Navbar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Handmade Pet Accessories`,
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${nunito.variable}`}>
      <body className="font-body min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Update `app/cart/page.tsx` — switch Footer import to layout/**

Change only the Footer import line from:
```tsx
import Footer from '@/components/Footer';
```
to:
```tsx
import Footer from '@/components/layout/Footer';
```

- [ ] **Step 6: Commit**

```bash
git add components/layout/ app/layout.tsx app/cart/page.tsx
git commit -m "feat: add layout/ components (Container, Navbar, Footer) and update imports"
```

---

## Task 3: Homepage Sections

**Files:**
- Create: `components/sections/Hero.tsx`
- Create: `components/sections/FeaturedProducts.tsx`
- Create: `components/sections/Story.tsx`
- Create: `components/sections/Categories.tsx`
- Create: `components/sections/CTA.tsx`
- Rewrite: `app/page.tsx`

- [ ] **Step 1: Create `components/sections/Hero.tsx`**

```tsx
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/layout/Container";
import { SITE_CONFIG } from "@/lib/config";
import { products } from "@/data/products";

export default function Hero() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-terracotta font-medium mb-5 flex items-center gap-2.5">
            <span className="inline-block w-7 h-px bg-terracotta" />
            Handmade with love
          </p>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.2rem)] font-light text-gray-800 leading-[1.12] mb-6">
            Accessories made
            <br />
            <em className="italic text-terracotta">for those you adore</em>
          </h1>
          <p className="text-sm leading-relaxed text-gray-500 max-w-[420px] mb-10">
            {SITE_CONFIG.tagline}. Each piece is hand-crafted with care and
            shipped with love.
          </p>
          <div className="flex gap-3.5 flex-wrap">
            <Link
              href="/shop"
              className="bg-espresso text-cream px-8 py-3.5 rounded-lg text-sm font-medium tracking-wide hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Shop Now
            </Link>
            <Link
              href="/shop"
              className="border border-gray-200 text-gray-500 px-6 py-3.5 rounded-lg text-sm hover:bg-gray-100 hover:text-gray-800 transition-all duration-200"
            >
              View All
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 grid-rows-2 gap-3.5 h-[380px] md:h-[460px]">
          <Link
            href={`/product/${products[0].id}`}
            className="row-span-2 rounded-2xl overflow-hidden relative hover:opacity-95 transition-opacity duration-200"
          >
            <Image
              src={products[0].image}
              alt={products[0].name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 30vw"
            />
          </Link>
          <Link
            href={`/product/${products[1].id}`}
            className="rounded-2xl overflow-hidden relative hover:opacity-95 transition-opacity duration-200"
          >
            <Image
              src={products[1].image}
              alt={products[1].name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          </Link>
          <Link
            href={`/product/${products[2].id}`}
            className="rounded-2xl overflow-hidden relative hover:opacity-95 transition-opacity duration-200"
          >
            <Image
              src={products[2].image}
              alt={products[2].name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/FeaturedProducts.tsx`**

```tsx
import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  const featured = products.slice(0, 3);

  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.18em] text-sage font-medium mb-3.5 flex items-center justify-center gap-2.5">
            <span className="inline-block w-5 h-px bg-sage" />
            Our Collection
            <span className="inline-block w-5 h-px bg-sage" />
          </p>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light text-gray-800">
            Featured <em className="italic">Pieces</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-block border border-gray-200 text-gray-500 px-8 py-3 rounded-lg text-sm hover:bg-gray-100 hover:text-gray-800 transition-all duration-200"
          >
            View All Products →
          </Link>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/Story.tsx`**

```tsx
import Container from "@/components/layout/Container";

export default function Story() {
  return (
    <section className="py-24 md:py-32 bg-parchment">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-terracotta font-medium mb-5 flex items-center justify-center gap-2.5">
            <span className="inline-block w-5 h-px bg-terracotta" />
            Our Story
            <span className="inline-block w-5 h-px bg-terracotta" />
          </p>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light text-gray-800 mb-8">
            Made by hand,
            <br />
            <em className="italic text-terracotta">with intention</em>
          </h2>
          <p className="text-sm leading-relaxed text-gray-500 mb-5">
            PurrfectPalette began as a small passion project — painting tiny
            canvases and stitching pouches in a quiet corner of a room full of
            craft supplies and curious pets. Every piece that leaves our hands
            is made one at a time, with care.
          </p>
          <p className="text-sm leading-relaxed text-gray-500 mb-5">
            We believe accessories should feel personal. Not mass-produced, not
            identical. That's why each item is painted, assembled, or sewn to
            order — which means what arrives in your hands was made specifically
            for you.
          </p>
          <p className="text-sm leading-relaxed text-gray-500">
            Whether it's a keychain for your daily bag or a custom portrait of
            your pet, we put the same love into every single one. 🐾
          </p>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Create `components/sections/Categories.tsx`**

```tsx
import Link from "next/link";
import Container from "@/components/layout/Container";

const CATEGORIES = [
  {
    emoji: "🎨",
    title: "Keychains",
    story:
      "Tiny canvases you carry everywhere. Each mandala, portrait, or motif is hand-painted just for you.",
    href: "/shop?category=keychain",
    bg: "bg-rose-pale",
    accent: "text-terracotta",
  },
  {
    emoji: "👜",
    title: "Pouches",
    story:
      "Keep your essentials wrapped in something beautiful. Canvas pouches made to carry what matters most.",
    href: "/shop?category=pouch",
    bg: "bg-sage-pale",
    accent: "text-sage",
  },
  {
    emoji: "✨",
    title: "Custom Orders",
    story:
      "Have something specific in mind? We'll craft it from scratch — your idea, our hands.",
    href: "/shop?category=custom",
    bg: "bg-peach",
    accent: "text-mocha",
  },
];

export default function Categories() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <Container>
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.18em] text-mocha/50 font-medium mb-3.5">
            Shop by Category
          </p>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light text-gray-800">
            Find your{" "}
            <em className="italic text-terracotta">perfect piece</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className={`${cat.bg} rounded-3xl p-8 flex flex-col gap-4 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group`}
            >
              <span className="text-4xl">{cat.emoji}</span>
              <div>
                <h3
                  className={`font-display text-xl font-medium ${cat.accent} mb-2`}
                >
                  {cat.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {cat.story}
                </p>
              </div>
              <span className="text-xs font-medium text-gray-400 group-hover:text-gray-600 transition-colors duration-200 mt-auto">
                Browse {cat.title} →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 5: Create `components/sections/CTA.tsx`**

```tsx
import { SITE_CONFIG } from "@/lib/config";

export default function CTA() {
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to place an order from PurrfectPalette."
  )}`;

  return (
    <section className="py-24 md:py-32 bg-espresso text-cream">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-parchment/50 font-medium mb-5">
          Ready to order?
        </p>
        <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light text-parchment mb-6">
          Chat with us on{" "}
          <em className="italic text-sage">WhatsApp</em>
        </h2>
        <p className="text-sm leading-relaxed text-parchment/60 mb-10 max-w-md mx-auto">
          Have a question, want a custom piece, or ready to order? Drop us a
          message — we usually respond within a few hours.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-sage text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-sage/90 hover:-translate-y-0.5 transition-all duration-200"
        >
          <WhatsAppIcon />
          Chat to Order
        </a>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
```

- [ ] **Step 6: Rewrite `app/page.tsx`**

Replace the entire file with:

```tsx
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Story from "@/components/sections/Story";
import Categories from "@/components/sections/Categories";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Story />
      <Categories />
      <CTA />
      <Footer />
    </>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add components/sections/ app/page.tsx
git commit -m "feat: add homepage sections (Hero, FeaturedProducts, Story, Categories, CTA)"
```

---

## Task 4: ProductCard Update + Shop Page

**Files:**
- Modify: `components/ProductCard.tsx`
- Rewrite: `app/shop/page.tsx`

- [ ] **Step 1: Update `components/ProductCard.tsx` — link to `/product/` not `/shop/`**

Change both link hrefs from `/shop/${product.id}` to `/product/${product.id}`. The full updated file:

```tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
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
    <article className="product-card group bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1">
      <Link
        href={`/product/${product.id}`}
        className="block aspect-square overflow-hidden relative"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>

      <div className="p-5 space-y-3">
        <p className="text-[0.67rem] uppercase tracking-[0.12em] text-gray-400">
          {product.category}
        </p>
        <Link href={`/product/${product.id}`}>
          <h2 className="font-display text-lg font-medium text-gray-800 leading-tight hover:text-terracotta transition-colors duration-200">
            {product.name}
          </h2>
        </Link>
        <div className="flex items-center justify-between pt-1">
          <span className="text-base font-semibold text-terracotta">
            ₹{product.price}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`text-xs font-medium px-5 py-2 rounded-lg transition-all duration-200 ${
              added
                ? "bg-sage text-white"
                : product.inStock
                ? "bg-espresso text-cream hover:opacity-90"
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
```

- [ ] **Step 2: Rewrite `app/shop/page.tsx`**

Replace the entire file with a version that reads the initial category from the URL query param (`?category=keychain`) using `useSearchParams`, wrapped in Suspense as required by Next.js App Router:

```tsx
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
    () => (filter === "all" ? products : products.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 pb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-gray-800 mb-2.5">
          Our Collection
        </h1>
        <p className="text-[0.9rem] text-mocha/60 leading-[1.6]">
          Handmade accessories crafted with care. Every piece is unique.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-8 flex gap-2.5 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-xs px-5 py-2 rounded-lg border font-medium transition-all duration-200 ${
              filter === f.value
                ? "bg-espresso text-cream border-espresso"
                : "border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 px-4">
          <p className="font-display text-2xl text-gray-400 mb-2">
            Nothing here yet
          </p>
          <p className="text-sm text-gray-400">Try a different filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 pb-20">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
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
```

- [ ] **Step 3: Commit**

```bash
git add components/ProductCard.tsx app/shop/page.tsx
git commit -m "feat: update ProductCard links to /product/, add custom filter and URL param support to shop"
```

---

## Task 5: Product Detail Page

**Files:**
- Create: `app/product/[id]/page.tsx`
- Delete: `app/shop/[id]/page.tsx`

- [ ] **Step 1: Create directory `app/product/[id]/`**

```bash
mkdir -p /c/Users/Aswin-pc/Desktop/Project/Shree/app/product/\[id\]
```

- [ ] **Step 2: Create `app/product/[id]/page.tsx`**

```tsx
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

  function handleAddToCart() {
    addToCart(product!, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
        <div className="rounded-2xl overflow-hidden aspect-square relative shadow-card border border-black/5">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div>
          <Link
            href="/shop"
            className="text-xs text-gray-400 hover:text-gray-800 flex items-center gap-1.5 mb-7 transition-colors duration-200"
          >
            ← Back to shop
          </Link>

          <p className="text-xs uppercase tracking-widest text-terracotta mb-3">
            {product.category}
          </p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,2.8rem)] font-semibold text-gray-800 leading-[1.15] mb-2">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold text-terracotta mb-6">
            ₹{product.price}
          </p>

          <div className="h-px bg-black/5 mb-6" />

          <p className="text-sm leading-relaxed text-gray-500 mb-7">
            {product.description}
          </p>

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2.5 mb-7">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-gray-500 bg-cream rounded-full px-4 py-1.5 border border-black/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 mb-8">
            <span className="text-xs text-gray-400 uppercase tracking-widest">
              Quantity
            </span>
            <QtyControl
              qty={qty}
              onIncrease={() => setQty((q) => q + 1)}
              onDecrease={() => setQty((q) => Math.max(1, q - 1))}
            />
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-3.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-200
                hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 ${
                  added ? "bg-sage text-white" : "bg-espresso text-cream"
                } ${!product.inStock ? "opacity-50 cursor-not-allowed" : ""}`}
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
              className="w-full py-3.5 rounded-xl text-sm font-medium tracking-wide border border-sage text-sage flex items-center justify-center gap-2.5 hover:bg-sage/10 transition-all duration-200"
            >
              <WhatsAppIcon />
              Order on WhatsApp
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
```

- [ ] **Step 3: Delete `app/shop/[id]/page.tsx`**

```bash
rm /c/Users/Aswin-pc/Desktop/Project/Shree/app/shop/\[id\]/page.tsx
rmdir /c/Users/Aswin-pc/Desktop/Project/Shree/app/shop/\[id\]
```

- [ ] **Step 4: Commit**

```bash
git add app/product/ app/shop/
git commit -m "feat: add /product/[id] page with Add to Cart + WhatsApp CTA, remove /shop/[id]"
```

---

## Task 6: About Page

**Files:**
- Create: `app/about/page.tsx`

- [ ] **Step 1: Create `app/about/page.tsx`**

```tsx
import Container from "@/components/layout/Container";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      {/* Origin — split layout, parchment bg */}
      <section className="py-24 md:py-32 bg-parchment">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-terracotta font-medium mb-5 flex items-center gap-2.5">
              <span className="inline-block w-7 h-px bg-terracotta" />
              Our Story
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,3.5rem)] font-light text-gray-800 leading-[1.12] mb-6">
              Made by hand,
              <br />
              <em className="italic text-terracotta">one piece at a time</em>
            </h1>
            <p className="text-sm leading-relaxed text-gray-500 max-w-[420px]">
              PurrfectPalette began as a small passion project — painting tiny
              canvases and crafting pouches with care, surrounded by craft
              supplies and curious pets. Every piece is made with intention,
              never mass-produced.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full bg-rose-pale flex items-center justify-center">
              <span className="text-8xl">🐾</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Process — centered, white bg */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-sage font-medium mb-3.5">
              How we make it
            </p>
            <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-light text-gray-800">
              The <em className="italic text-sage">process</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              [
                "01",
                "You choose",
                "Browse the shop or reach out with a custom idea. We love hearing about what you have in mind.",
              ],
              [
                "02",
                "We craft",
                "Each piece is painted, assembled, or sewn to order. No two are exactly alike.",
              ],
              [
                "03",
                "We ship",
                "Carefully packed and sent your way within 3–5 days. Made just for you.",
              ],
            ].map(([num, title, desc]) => (
              <div key={num}>
                <span className="font-display text-4xl font-light text-terracotta block mb-4">
                  {num}
                </span>
                <p className="text-sm font-semibold text-gray-800 mb-2">
                  {title}
                </p>
                <p className="text-sm leading-relaxed text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values strip — parchment bg */}
      <section className="py-16 bg-parchment border-t border-black/5">
        <Container>
          <div className="flex flex-wrap justify-center gap-6">
            {["100% Handmade", "Made to Order", "Shipped with Love 🧶"].map(
              (value) => (
                <span
                  key={value}
                  className="text-sm font-medium text-gray-600 bg-white px-6 py-3 rounded-full border border-black/5 shadow-card"
                >
                  {value}
                </span>
              )
            )}
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat: add About page with brand story, process steps, and values strip"
```

---

## Task 7: Cleanup and Verification

**Files:**
- Delete: `data/products.json`
- Delete: `components/Navbar.tsx`
- Delete: `components/Footer.tsx`

- [ ] **Step 1: Delete old data and components**

```bash
rm /c/Users/Aswin-pc/Desktop/Project/Shree/data/products.json
rm /c/Users/Aswin-pc/Desktop/Project/Shree/components/Navbar.tsx
rm /c/Users/Aswin-pc/Desktop/Project/Shree/components/Footer.tsx
```

- [ ] **Step 2: Verify no remaining imports of old files**

Run these checks — each should return zero results:

```bash
grep -r "from '@/components/Navbar'" /c/Users/Aswin-pc/Desktop/Project/Shree/app /c/Users/Aswin-pc/Desktop/Project/Shree/components
grep -r "from '@/components/Footer'" /c/Users/Aswin-pc/Desktop/Project/Shree/app /c/Users/Aswin-pc/Desktop/Project/Shree/components
grep -r "products.json" /c/Users/Aswin-pc/Desktop/Project/Shree/app /c/Users/Aswin-pc/Desktop/Project/Shree/components
```

Expected: no output for any of the three commands. If any are found, update the import in that file to the correct layout/ path.

- [ ] **Step 3: TypeScript check**

```bash
cd /c/Users/Aswin-pc/Desktop/Project/Shree && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Dev server smoke test**

```bash
cd /c/Users/Aswin-pc/Desktop/Project/Shree && npm run dev
```

Open in browser and verify:
- `http://localhost:3000` — Homepage loads with all 5 sections (Hero → FeaturedProducts → Story → Categories → CTA)
- `http://localhost:3000/shop` — Shop page loads, filter tabs show All / Keychains / Pouches / Custom
- `http://localhost:3000/shop?category=keychain` — Shop opens pre-filtered to Keychains
- `http://localhost:3000/product/keychain-pink-mandala` — Product detail loads, both buttons visible (Add to Cart + Order on WhatsApp)
- `http://localhost:3000/about` — About page loads with 3 sections
- `http://localhost:3000/cart` — Cart page loads, Footer shows correctly

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: remove old components/Navbar, components/Footer, and data/products.json after migration"
```

---

## Self-Review Checklist

| Spec Requirement | Covered In |
|-----------------|------------|
| `lib/config.ts` with whatsappNumber | Task 1 Step 1 |
| `types/product.ts` with `custom` category | Task 1 Step 2 |
| `data/products.ts` with 6–10 products | Task 1 Step 3 (11 products) |
| `components/layout/Container.tsx` | Task 2 Step 1 |
| `components/layout/Navbar.tsx` with About link | Task 2 Step 2 |
| `components/layout/Footer.tsx` with nav links | Task 2 Step 3 |
| 5-section homepage with alternating layouts | Task 3 |
| Shop page with `custom` filter + URL param | Task 4 Step 2 |
| ProductCard links to `/product/` | Task 4 Step 1 |
| `/product/[id]` with Add to Cart + WhatsApp | Task 5 |
| WhatsApp URL with encodeURIComponent | Task 5 Step 2 |
| About page (story + process + values) | Task 6 |
| Delete `shop/[id]` | Task 5 Step 3 |
| Cart/checkout kept intact | Tasks 2 & 4 (import updates only) |
