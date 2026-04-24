import Container from "@/components/layout/Container";

export default function Story() {
  return (
    <section className="py-32 md:py-44 bg-parchment">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-terracotta font-semibold mb-8 flex items-center justify-center gap-4">
            <span className="inline-block w-8 h-px bg-terracotta/40" />
            Our Story
            <span className="inline-block w-8 h-px bg-terracotta/40" />
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light text-espresso leading-[1.06] mb-6">
            Made by hand,
            <br />
            <em className="italic text-terracotta">with intention</em>
          </h2>
          <div className="w-16 h-px bg-terracotta/25 mx-auto mb-12" />
          <div className="space-y-7 text-[0.95rem] leading-[1.9] text-mocha/60">
            <p>
              PurrfectPalette began as a small passion project — painting tiny
              canvases and stitching pouches in a quiet corner of a room full of
              craft supplies and curious pets. Every piece that leaves our hands
              is made one at a time, with care.
            </p>
            <p>
              We believe accessories should feel personal. Not mass-produced, not
              identical. That&apos;s why each item is painted, assembled, or sewn to
              order — which means what arrives in your hands was made specifically
              for you.
            </p>
            <p>
              Whether it&apos;s a keychain for your daily bag or a custom portrait of
              your pet, we put the same love into every single one.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
