import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  CarFront,
  Wind,
  CalendarCheck,
  Armchair,
} from "lucide-react";
import BookingForm from "../components/BookingForm";
import { RESTAURANT_INFO, buildWhatsAppUrl } from "../data/restaurantInfo";

const FACILITIES = [
  { icon: CarFront, label: "Parking available" },
  { icon: Wind, label: "Air-conditioned dining" },
  { icon: CalendarCheck, label: "Online booking enquiry" },
  { icon: Armchair, label: "Indoor & outdoor seating" },
];

export default function Contact() {
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello Kakarla's Kitchen! I have a question about dining / directions / menu."
  );

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=Kakarla's%20Kitchen%20Nandikotkur%20Rd%20Kalluru%20Kurnool%20Andhra%20Pradesh%20518002&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#591D25] text-[#FFF8EF] py-14 sm:py-18 border-b border-[#D6A84B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-3"
          >
            <span className="inline-block text-xs uppercase tracking-[0.22em] font-semibold text-[#D6A84B]">
              Contact &amp; Location
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold">
              We&apos;d Love to Welcome You
            </h1>
            <p className="text-sm sm:text-base text-[#EDE3D5]/90 leading-relaxed">
              Visit us on Nandikotkur Road in Kurnool, call ahead, message us on
              WhatsApp, or submit a table reservation enquiry below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info + Quick CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#EDE3D5]/55 border border-[#EDE3D5] rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#191719]">
                    {RESTAURANT_INFO.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D87532] font-semibold mt-1">
                    {RESTAURANT_INFO.city}
                  </p>
                </div>

                <div className="space-y-4 text-sm text-[#191719]/85">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#591D25] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#191719]">Address</p>
                      <p className="mt-0.5 leading-relaxed">
                        {RESTAURANT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#591D25] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#191719]">Phone</p>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="mt-0.5 inline-block text-[#591D25] font-semibold hover:underline"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#591D25] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#191719]">Opening Hours</p>
                      <p className="mt-0.5">{RESTAURANT_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                {/* Facilities */}
                <div className="pt-4 border-t border-[#191719]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#191719]/70 mb-3">
                    Facilities
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FACILITIES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2 text-xs font-medium text-[#191719] bg-[#FFF8EF] px-3 py-2 rounded-lg border border-[#EDE3D5]"
                        >
                          <Icon className="w-4 h-4 text-[#591D25] shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3 Direct Action Buttons */}
                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D6A84B]" />
                    <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#591D25]/30 hover:border-[#591D25] text-[#591D25] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-[#EDE3D5] shadow-sm bg-[#EDE3D5]">
            <div className="p-4 sm:px-6 bg-[#191719] text-[#FFF8EF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-bold">
                  Find Us on Nandikotkur Road, Kurnool
                </h3>
                <p className="text-xs text-[#EDE3D5]/75">
                  {RESTAURANT_INFO.address}
                </p>
              </div>
              <a
                href={RESTAURANT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6A84B] hover:underline shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
            <iframe
              title="Kakarla's Kitchen Location Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] sm:h-[420px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
