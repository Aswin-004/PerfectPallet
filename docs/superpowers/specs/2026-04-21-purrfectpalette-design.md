# PurrfectPalette — Refactor & Rebuild Design Spec

**Date:** 2026-04-21  
**Approach:** Option A — Surgical refactor of existing Next.js + Tailwind project  
**App:** Premium aesthetic product catalog for handmade pet accessories with cart + WhatsApp ordering

---

## 1. Goals

- Replace the cart-only ordering with a dual flow: cart (with payment) + WhatsApp (secondary)
- Restructure flat component files into `layout/` and `sections/` subfolders
- Build a premium scroll-based homepage with alternating section layouts
- Add missing pages: `/about`, `/product/[id]`
- Improve category storytelling with narrative-driven category cards
- Keep cart minimal and functional (not removed)

---

## 2. Folder Structure

```
/app
  page.tsx                     ← Homepage
  shop/page.tsx                ← Product grid with filter
  product/[id]/page.tsx        ← Product detail (new route)
  about/page.tsx               ← Brand story page
  cart/page.tsx                ← Keep (minimal cart)
  checkout/page.tsx            ← Keep (payment flow)
  layout.tsx                   ← Keep (fonts, CartProvider, Navbar)

/components
  /layout
    Navbar.tsx                 ← Sticky, minimal: Home | Shop | About + cart badge
    Footer.tsx                 ← Brand name, tagline, nav links
    Container.tsx              ← Reusable max-w-6xl mx-auto px-4 wrapper

  /sections
    Hero.tsx                   ← Split layout: text left, product mosaic right
    FeaturedProducts.tsx       ← 3-col product grid with section heading
    Story.tsx                  ← Centered, warm background, brand narrative
    Categories.tsx             ← 3 narrative cards with category storytelling
    CTA.tsx                    ← Full-width WhatsApp strip

  ProductCard.tsx              ← Reusable card with "Add to Cart" button

/context
  CartContext.tsx              ← Unchanged

/data
  products.ts                  ← Typed .ts file (replaces products.json)

/types
  product.ts                   ← Updated: category = "pouch" | "keychain" | "custom"

/lib
  config.ts                    ← Add WHATSAPP_NUMBER placeholder
```

---

## 3. Data Layer

**File:** `data/products.ts`

```ts
export type Product = {
  id: string
  name: string
  price: number
  category: "pouch" | "keychain" | "custom"
  image: string
  description: string
  inStock: boolean
  emoji: string
  gradientFrom: string
  gradientTo: string
  tags?: string[]
}
```

- Migrate all 9 existing products from `products.json` verbatim
- Add 1–2 `custom` category products (e.g. "Custom Pet Portrait Keychain", "Personalised Name Pouch")
- Export as `export const products: Product[]`
- Delete `data/products.json` after migration

---

## 4. Pages

### 4.1 Homepage (`app/page.tsx`)

Five scroll sections with **alternating layouts** (light/warm bg, centered/split, text-left/text-right):

| # | Section | Layout | Background |
|---|---------|---------|------------|
| 1 | Hero | Split: text-left, mosaic-right | cream (default) |
| 2 | FeaturedProducts | Centered heading + 3-col grid | white |
| 3 | Story | Centered, max-w-2xl prose | parchment (warm) |
| 4 | Categories | 3 narrative cards in a row | cream |
| 5 | CTA | Full-width centered WhatsApp strip | espresso (dark) |

Each section uses `py-24` or `py-32` for spacious vertical rhythm.

### 4.2 Shop Page (`app/shop/page.tsx`)

- Keep existing filter tabs (All / Keychains / Pouches) + add **Custom** filter
- Product grid: 1-col mobile → 2-col tablet → 3-col desktop
- Empty state message when filter returns no results
- `ProductCard` reused unchanged

### 4.3 Product Detail (`app/product/[id]/page.tsx`)

New route replacing `/shop/[id]`. Layout:

- Left: large square image, rounded-2xl, shadow-card
- Right: category label → name (display font) → price → divider → description → tags → qty control → **two CTA buttons**:
  - Primary: "Add to Cart" → `bg-espresso text-cream` (full width)
  - Secondary: "Order on WhatsApp" → `border border-sage text-sage` with WhatsApp icon (full width)
- WhatsApp URL: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(...)}`

### 4.4 About Page (`app/about/page.tsx`)

Static page, two alternating blocks:

1. **Brand origin** — how PurrfectPalette started, warm parchment bg, text-left + decorative image-right
2. **Process** — 3-step how it's made, centered, white bg
3. **Values strip** — 3 value pills: "100% Handmade" / "Made to Order" / "Shipped with Love"

---

## 5. Section Designs

### Hero
- Eyebrow: `"Handmade with love"` with terracotta line
- H1: serif italic accent word
- Subtext from `SITE_CONFIG.tagline`
- CTAs: "Shop Now" (dark) + "View All" (ghost)
- Right: 2-column product mosaic (3 images, first spans 2 rows)

### FeaturedProducts
- Section tag in sage, H2 with italic accent
- Show first 3 products from `products`
- "View All →" ghost link below grid

### Story
- Centered, `max-w-2xl`
- Eyebrow tag + large serif headline + 2-3 paragraphs of brand narrative
- Background: `bg-parchment`
- Subtle decorative leaf/paw motif (text emoji, not image dependency)

### Categories
- 3 cards side by side (stacks on mobile)
- Each card has: emoji, title, **2-sentence story** (not just a label), link to filtered shop
- Hover: card lifts with `shadow-card-hover`, subtle bg shift
- Categories:
  - **Keychains** — "Tiny canvases you carry everywhere. Each mandala, portrait, or motif is hand-painted just for you."
  - **Pouches** — "Keep your essentials wrapped in something beautiful. Canvas pouches made to carry what matters most."
  - **Custom Orders** — "Have something specific in mind? We'll craft it from scratch — your idea, our hands."

### CTA (WhatsApp Strip)
- `bg-espresso text-cream`, `py-24`
- Centered: headline + subtext + WhatsApp button (sage green, rounded-full)
- Button: WhatsApp icon SVG + "Chat to Order"
- Links to `wa.me/${WHATSAPP_NUMBER}`

---

## 6. Components

### Container.tsx
```tsx
export default function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-4 ${className ?? ''}`}>{children}</div>
}
```

### Navbar.tsx
- Links: Home | Shop | About
- Right: cart badge (icon + count, shown only if cartCount > 0)
- `sticky top-0 z-50 bg-parchment/90 backdrop-blur-xl`
- Active link: `text-gray-800 font-medium`, inactive: `text-gray-500 hover:text-gray-800`

### Footer.tsx
- Left: brand name (display font)
- Center: short tagline
- Right: links (Home, Shop, About)
- Background: `bg-espresso text-parchment/60`

### ProductCard.tsx
- Keep existing design exactly — "Add to Cart" button, hover lift, image zoom
- Route link points to `/product/${product.id}` (updated from `/shop/`)

---

## 7. WhatsApp Integration

Config in `lib/config.ts`:
```ts
export const SITE_CONFIG = {
  name: "PurrfectPalette",
  tagline: "...",
  description: "...",
  whatsappNumber: "PLACEHOLDER", // Replace with your number e.g. "919999999999"
}
```

Helper used in product detail page:
```ts
const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  `Hi, I want to order ${product.name} (₹${product.price})`
)}`
```

---

## 8. What Changes vs Current Codebase

| File | Action |
|------|--------|
| `app/page.tsx` | Refactor: extract sections, import from `/sections` |
| `app/shop/page.tsx` | Update: add `custom` filter, update ProductCard links |
| `app/shop/[id]/page.tsx` | Delete (replaced by `/product/[id]`) |
| `app/product/[id]/page.tsx` | New: product detail with dual CTA |
| `app/about/page.tsx` | New |
| `app/cart/page.tsx` | Keep (minimal, no changes) |
| `app/checkout/page.tsx` | Keep (no changes) |
| `components/Navbar.tsx` | Update: add About link, move to `layout/` |
| `components/Footer.tsx` | Update: add nav links, move to `layout/` |
| `components/Container.tsx` | New, in `layout/` |
| `components/sections/Hero.tsx` | New (extracted) |
| `components/sections/FeaturedProducts.tsx` | New (extracted) |
| `components/sections/Story.tsx` | New |
| `components/sections/Categories.tsx` | New |
| `components/sections/CTA.tsx` | New |
| `components/ProductCard.tsx` | Update: link to `/product/` not `/shop/` |
| `data/products.ts` | New (migrated from JSON + custom items) |
| `data/products.json` | Delete |
| `types/product.ts` | Update: add `custom` to category union |
| `lib/config.ts` | Update: add `whatsappNumber` placeholder |

---

## 9. Design Principles

- **Spacing**: `py-24` minimum per section, `py-32` for hero/CTA
- **Typography**: display font (Cormorant Garamond) for headings with italic accent word; body font (Nunito) for all copy
- **Palette**: terracotta for accents/prices, espresso for primary buttons/footer, sage for secondary actions, parchment/cream for warm backgrounds
- **Shadows**: `shadow-card` at rest, `shadow-card-hover` on hover
- **Radius**: `rounded-2xl` for cards/images, `rounded-full` for pills/tags
- **Alternating layouts**: each homepage section differs in bg, alignment, and visual weight to create rhythm as the user scrolls

---

## 10. Out of Scope

- Authentication / user accounts
- Real payment gateway integration (checkout page kept as placeholder)
- Image upload / CMS
- Search functionality
- Mobile hamburger menu (existing desktop nav sufficient for MVP)
