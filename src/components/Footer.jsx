import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, ExternalLink, MessageCircle } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantInfo";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#191719] text-[#FFF8EF] pt-16 pb-24 md:pb-10 border-t border-[#D6A84B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF8EF]/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#591D25] border border-[#D6A84B]/40 text-[#D6A84B] flex items-center justify-center font-serif font-bold text-xl">
                K
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#FFF8EF]">
                  {RESTAURANT_INFO.name}
                </h2>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D6A84B]">
                  Kurnool, Andhra Pradesh
                </p>
              </div>
            </div>

            <p className="text-[#EDE3D5]/85 text-sm leading-relaxed max-w-md font-serif italic text-base">
              &ldquo;{RESTAURANT_INFO.tagline}&rdquo;
            </p>
            <p className="text-[#EDE3D5]/70 text-sm leading-relaxed max-w-md">
              A welcoming, flavour-focused dining destination serving aromatic biryanis,
              vegetarian specialties, tasty starters, and refreshing tea in a peaceful
              setting.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#591D25] hover:bg-[#D87532] text-[#FFF8EF] text-xs font-medium px-4 py-2.5 rounded-lg border border-[#D6A84B]/30 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D6A84B]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={RESTAURANT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FFF8EF]/5 hover:bg-[#FFF8EF]/15 text-[#FFF8EF] text-xs font-medium px-4 py-2.5 rounded-lg border border-[#FFF8EF]/15 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#D6A84B]" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#D6A84B] mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#EDE3D5]/80 hover:text-[#D6A84B] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D6A84B]/50" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#D6A84B] mb-4">
              Visit &amp; Contact
            </h3>
            <div className="space-y-3.5 text-sm text-[#EDE3D5]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D6A84B] shrink-0 mt-1" />
                <p className="leading-relaxed">{RESTAURANT_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D6A84B] shrink-0" />
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-[#D6A84B] transition-colors font-medium text-[#FFF8EF]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D6A84B] shrink-0" />
                <span>{RESTAURANT_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EDE3D5]/60">
          <p>&copy; 2026 Kakarla&apos;s Kitchen. All Rights Reserved.</p>
          <p>
            Parking Available &middot; Air-Conditioned Dining &middot; Indoor &amp; Outdoor Seating
          </p>
        </div>
      </div>
    </footer>
  );
}
