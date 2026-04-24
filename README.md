# 🎨 PurrfectPalette

> A premium handmade accessories e-commerce storefront — keychains, pouches & custom commissions — built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## ✨ Overview

PurrfectPalette is a production-ready catalog and checkout experience for a handmade art accessories brand. Every product is hand-painted on wood or fabric — customers can browse, cart, and pay entirely online.

**Live features:**
- Browse curated keychains, pouches, and custom commissions
- Add to cart with persistent quantity management
- Full checkout flow with form validation
- Razorpay payment integration (INR)
- Free shipping on orders ₹499+
- Fully responsive across mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| State | React Context API (`CartContext`) |
| Payments | [Razorpay](https://razorpay.com/) (client-side) |
| Images | Next.js `<Image />` with local assets |

---

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home — Hero, Featured, Categories, CTA
│   ├── layout.tsx          # Root layout with Navbar
│   ├── globals.css         # Global styles & Tailwind config
│   ├── shop/               # Shop listing page
│   ├── product/            # Dynamic product detail page
│   ├── cart/               # Cart page
│   ├── checkout/           # Checkout + Razorpay payment
│   └── about/              # Brand story page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Responsive nav with cart count
│   │   ├── Footer.tsx      # Brand footer
│   │   └── Container.tsx   # Max-width wrapper
│   ├── sections/
│   │   ├── Hero.tsx        # Landing hero section
│   │   ├── FeaturedProducts.tsx
│   │   ├── Categories.tsx
│   │   ├── Story.tsx
│   │   └── CTA.tsx
│   ├── ProductCard.tsx     # Reusable product card
│   ├── CartItem.tsx        # Cart line item component
│   ├── QtyControl.tsx      # +/- quantity control
│   └── SummaryBox.tsx      # Order summary panel
│
├── context/
│   └── CartContext.tsx     # Global cart state (add, remove, qty, clear)
│
├── data/
│   └── products.ts         # Single source of truth for all products
│
├── types/
│   └── product.ts          # Product TypeScript interface
│
└── public/
    └── images/             # Product images (local assets)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/purrfet-palette.git
cd purrfet-palette

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# → Add your Razorpay key (see below)

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

Create a `.env.local` file at the root:

```env
NEXT_PUBLIC_RAZORPAY_KEY=rzp_test_YourKeyHere
```

> ⚠️ Never commit `.env.local` to version control. It is already in `.gitignore`.

Get your Razorpay key from the [Razorpay Dashboard](https://dashboard.razorpay.com/).

---

## 🛒 Cart & Checkout Flow

1. User browses `/shop` or the homepage and adds items via **ProductCard**
2. Cart state is managed globally via **CartContext** (React Context + `useState`)
3. On `/cart`, users can adjust quantities or remove items
4. On `/checkout`, the user fills in name, phone, and delivery address
5. Form is validated client-side before Razorpay opens
6. On successful payment, cart is cleared and a confirmation screen is shown

**Shipping logic:**
- Orders ≥ ₹499 → **Free shipping**
- Orders < ₹499 → **₹40 flat shipping fee**

---

## 🎨 Product Catalogue

Products are defined in a single file: `data/products.ts`

| Category | Items | Price |
|---|---|---|
| Keychains | Mandala, Botanical, Koi, Character Duo, Custom Portrait… | ₹50 |
| Pouches | Cherry Bow, Personalised Canvas Pouch | ₹80 |
| Custom Commissions | Pet Portrait Keychain, Personalised Name Pouch | ₹120 – ₹150 |

To add a new product, simply append to the `products` array in `data/products.ts`. No other file needs to change.

---

## 📦 Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Lint with ESLint
```

---

## 🧩 Key Design Decisions

- **App Router** — Uses Next.js 14 App Router for modern layouts and server components
- **Single Data Source** — All products live in `data/products.ts`, making catalogue updates trivial
- **No external state library** — Cart is simple enough for React Context; no Redux/Zustand needed
- **Client-side Razorpay** — Payment widget loaded dynamically via script tag to avoid SSR issues
- **Type-safe** — Full TypeScript throughout; `Product` type shared across data, components, and pages

---

## 🤝 Contributing

This is a private project. If you'd like to suggest changes, open an issue or reach out directly.

---

## 📄 License

© 2025 PurrfectPalette. All rights reserved.
