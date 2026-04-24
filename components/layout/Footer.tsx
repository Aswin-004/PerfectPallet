import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-espresso text-parchment/45 px-6 md:px-20 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-14">
          <div className="space-y-3">
            <span className="font-display text-[1.55rem] font-light text-parchment tracking-wide block">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[0.8rem] tracking-wide leading-[1.8] max-w-[280px] block">
              {SITE_CONFIG.tagline}
            </span>
          </div>
          <nav className="flex gap-8 text-[0.8rem] tracking-[0.06em]">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="hover:text-parchment/85 transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-parchment/8 pt-8">
          <p className="text-[0.68rem] text-parchment/25 tracking-[0.18em] uppercase text-center">
            Handmade with love · Every piece, one at a time
          </p>
        </div>
      </div>
    </footer>
  );
}
