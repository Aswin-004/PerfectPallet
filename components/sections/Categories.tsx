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
    <section className="py-32 md:py-44 bg-cream">
      <Container>
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.28em] text-mocha/45 font-semibold mb-6">
            Shop by Category
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light text-espresso leading-[1.06]">
            Find your{" "}
            <em className="italic text-terracotta">perfect piece</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className={`${cat.bg} border border-black/5 rounded-2xl p-10 flex flex-col gap-6 hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 group`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/70 flex items-center justify-center text-4xl shadow-sm">
                {cat.emoji}
              </div>
              <div className="space-y-3">
                <h3 className={`font-display text-2xl font-medium ${cat.accent} leading-tight`}>
                  {cat.title}
                </h3>
                <p className="text-[0.875rem] leading-[1.85] text-mocha/55">
                  {cat.story}
                </p>
              </div>
              <span className={`text-xs font-semibold ${cat.accent} mt-auto flex items-center gap-2`}>
                Browse {cat.title}
                <span className="transition-transform duration-200 group-hover:translate-x-1.5 inline-block">→</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
