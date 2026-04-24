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
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-20 bg-cream/96 backdrop-blur-xl border-b border-espresso/6 h-20">
      <Link
        href="/"
        className="font-display text-[1.55rem] font-medium tracking-[0.01em] text-espresso hover:text-terracotta transition-colors duration-200"
      >
        {SITE_CONFIG.name}
      </Link>

      <div className="flex items-center gap-5 md:gap-10">
        {NAV_LINKS.map(({ href, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`hidden md:flex flex-col items-center gap-1.5 text-[0.8rem] tracking-[0.08em] transition-colors duration-200 ${
                isActive ? "text-espresso font-semibold" : "text-mocha/45 hover:text-espresso"
              }`}
            >
              {label}
              <span className={`h-px rounded-full bg-terracotta transition-all duration-200 ${isActive ? "w-full" : "w-0"}`} />
            </Link>
          );
        })}

        <Link
          href="/cart"
          className="relative flex items-center gap-2 text-[0.8rem] font-semibold px-5 py-2.5 rounded-full border border-espresso/10 bg-white/60 hover:bg-terracotta/8 hover:border-terracotta/25 transition-all duration-200 tracking-wide"
        >
          <BagIcon />
          <span className="hidden sm:inline text-espresso/80">Cart</span>
          {cartCount > 0 && (
            <span className="flex items-center justify-center w-[20px] h-[20px] rounded-full bg-terracotta text-cream text-[0.58rem] font-bold leading-none shadow-btn">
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
