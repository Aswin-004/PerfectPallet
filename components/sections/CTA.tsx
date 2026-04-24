import { SITE_CONFIG } from "@/lib/config";

export default function CTA() {
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to place an order from PurrfectPalette."
  )}`;

  return (
    <section className="py-32 md:py-44 bg-espresso text-cream">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-parchment/35 font-semibold mb-8">
          Ready to order?
        </p>
        <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light text-parchment leading-[1.06] mb-6">
          Chat with us on{" "}
          <em className="italic text-sage">WhatsApp</em>
        </h2>
        <div className="w-12 h-px bg-parchment/15 mx-auto mb-10" />
        <p className="text-[0.9rem] leading-[1.9] text-parchment/50 mb-14 max-w-sm mx-auto">
          Have a question, want a custom piece, or just ready to order? Drop us
          a message — we usually reply within a few hours.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-sage text-white px-12 py-5 rounded-full text-sm font-semibold tracking-[0.06em] hover:bg-sage/85 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(157,196,176,0.3)] transition-all duration-200"
        >
          <WhatsAppIcon />
          Chat to Order
        </a>
        <p className="text-xs text-parchment/25 mt-8 tracking-[0.1em] uppercase">
          Usually responds within a few hours
        </p>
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
