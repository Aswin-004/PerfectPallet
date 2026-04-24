import Container from "@/components/layout/Container";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <section className="py-32 md:py-48 bg-parchment">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-7">
            <p className="text-xs uppercase tracking-[0.28em] text-terracotta font-semibold flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-terracotta/40" />
              Our Story
            </p>
            <h1 className="font-display text-[clamp(2.8rem,6vw,4.4rem)] font-light text-espresso leading-[1.04]">
              Made by hand,
              <br />
              <em className="italic text-terracotta">one piece at a time</em>
            </h1>
            <div className="w-12 h-px bg-terracotta/25" />
            <p className="text-[0.95rem] leading-[1.9] text-mocha/55 max-w-[420px]">
              PurrfectPalette began as a small passion project — painting tiny
              canvases and crafting pouches with care, surrounded by craft
              supplies and curious pets. Every piece is made with intention,
              never mass-produced.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-72 h-72 rounded-full bg-rose-pale shadow-card flex items-center justify-center animate-float">
              <span className="text-9xl">🐾</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-32 md:py-44 bg-white">
        <Container>
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.28em] text-sage font-semibold mb-6 flex items-center justify-center gap-4">
              <span className="inline-block w-8 h-px bg-sage/40" />
              How we make it
              <span className="inline-block w-8 h-px bg-sage/40" />
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light text-espresso leading-[1.06]">
              The <em className="italic text-sage">process</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-center">
            {(
              [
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
              ] as [string, string, string][]
            ).map(([num, title, desc]) => (
              <div key={num} className="group space-y-5">
                <span className="font-display text-6xl font-light text-terracotta/25 block group-hover:text-terracotta/50 transition-colors duration-300">
                  {num}
                </span>
                <p className="text-base font-semibold text-espresso tracking-wide">
                  {title}
                </p>
                <p className="text-[0.9rem] leading-[1.9] text-mocha/55">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 bg-parchment border-t border-espresso/5">
        <Container>
          <div className="flex flex-wrap justify-center gap-4">
            {["100% Handmade", "Made to Order", "Shipped with Love"].map(
              (value) => (
                <span
                  key={value}
                  className="text-[0.8rem] font-semibold text-mocha/65 bg-white px-8 py-4 rounded-full border border-espresso/8 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 tracking-wide"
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
