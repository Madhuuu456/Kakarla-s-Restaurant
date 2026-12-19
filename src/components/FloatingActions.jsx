import { Phone, MessageCircle, Navigation } from "lucide-react";
import { RESTAURANT_INFO, buildWhatsAppUrl } from "../data/restaurantInfo";

export default function FloatingActions() {
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello Kakarla's Kitchen! I would like to enquire about your menu / table availability."
  );

  return (
    <>
      {/* Desktop / Tablet Floating Buttons */}
      <div className="hidden md:block">
        {/* Bottom-left: Call Now */}
        <a
          href={RESTAURANT_INFO.phoneHref}
          aria-label={`Call Now at ${RESTAURANT_INFO.phoneDisplay}`}
          className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2.5 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] px-4 py-3 rounded-full shadow-xl border border-[#D6A84B]/40 transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="w-8 h-8 rounded-full bg-[#D6A84B] text-[#191719] flex items-center justify-center">
            <Phone className="w-4 h-4" />
          </span>
          <span className="text-sm font-semibold pr-1">Call Now</span>
        </a>

        {/* Bottom-right: WhatsApp */}
        <a
          href={generalWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Kakarla's Kitchen"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB858] text-[#191719] px-4 py-3 rounded-full shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="text-sm font-semibold">WhatsApp</span>
        </a>
      </div>

      {/* Mobile Fixed Bottom CTA Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#191719]/95 backdrop-blur-md border-t border-[#D6A84B]/30 px-3 py-2.5 shadow-2xl"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 bg-[#591D25] text-[#FFF8EF] text-xs font-semibold py-2.5 rounded-lg border border-[#D6A84B]/30 active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-[#D6A84B]" />
            <span>Call</span>
          </a>

          <a
            href={generalWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#D6A84B] text-[#191719] text-xs font-semibold py-2.5 rounded-lg active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={RESTAURANT_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#FFF8EF]/10 text-[#FFF8EF] text-xs font-semibold py-2.5 rounded-lg border border-[#FFF8EF]/15 active:scale-95 transition-transform"
          >
            <Navigation className="w-4 h-4 text-[#D87532]" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </>
  );
}
