import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="py-36 md:py-52 bg-cream">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-terracotta font-semibold mb-10 flex items-center justify-center gap-4">
            <span className="inline-block w-10 h-px bg-terracotta/40" />
            Handmade with love
            <span className="inline-block w-10 h-px bg-terracotta/40" />
          </p>
          <h1 className="font-display text-[clamp(3.6rem,8vw,6rem)] font-light text-espresso leading-[1.03] mb-6">
            Handmade comfort
            <br />
            <em className="italic text-terracotta">for your pet</em>
          </h1>
          <p className="text-[1rem] leading-[1.9] text-mocha/55 max-w-md mx-auto mb-12">
            Crafted with love and care — painted, stitched, and shipped one piece at a time.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 bg-terracotta text-cream px-12 py-5 rounded-full text-sm font-bold tracking-[0.07em] shadow-btn hover:shadow-btn-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Shop the Collection
          </Link>
          <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
            {["Handmade", "Pet-safe materials", "Ships in 2–4 days"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-[0.72rem] text-mocha/45 font-medium tracking-wide">
                <span className="w-1 h-1 rounded-full bg-terracotta/40 inline-block" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
