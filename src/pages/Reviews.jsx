import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ExternalLink, MessageCircle, CalendarCheck } from "lucide-react";
import ReviewSection from "../components/ReviewSection";
import { RESTAURANT_INFO, buildWhatsAppUrl } from "../data/restaurantInfo";

export default function Reviews() {
  const feedbackWhatsApp = buildWhatsAppUrl(
    "Hello Kakarla's Kitchen! I recently visited and wanted to share my feedback."
  );

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="bg-[#591D25] text-[#FFF8EF] py-16 sm:py-20 border-b border-[#D6A84B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl space-y-4">
              <span className="inline-block text-xs uppercase tracking-[0.22em] font-semibold text-[#D6A84B]">
                Customer Reviews
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
                What People Love About Us
              </h1>
              <p className="text-base text-[#EDE3D5]/90 leading-relaxed">
                We take pride in serving satisfying food in a peaceful, welcoming
                atmosphere. Here are the highlights guests consistently share about
                Kakarla&apos;s Kitchen in Kurnool.
              </p>
            </div>

            <div className="bg-[#191719]/50 border border-[#D6A84B]/35 rounded-2xl p-6 sm:p-8 flex items-center gap-6 self-start lg:self-auto">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-5xl font-bold text-[#D6A84B]">
                    {RESTAURANT_INFO.rating}
                  </span>
                  <span className="text-lg text-[#EDE3D5]/70">
                    / {RESTAURANT_INFO.ratingOutOf}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(4)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#D6A84B] text-[#D6A84B]"
                    />
                  ))}
                  <Star className="w-4 h-4 fill-[#D6A84B]/50 text-[#D6A84B]" />
                </div>
                <p className="text-xs uppercase tracking-wider text-[#EDE3D5]/80 mt-2">
                  Overall Customer Rating
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Verified Themes Section */}
      <ReviewSection
        heading="Why Diners Choose Kakarla's Kitchen"
        buttonText="View More Reviews on Google"
      />

      {/* Verified Google Listing Callout */}
      <section className="py-16 bg-[#FFF8EF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl font-bold text-[#191719]">
            Read Verified Customer Feedback on Google
          </h2>
          <p className="text-sm sm:text-base text-[#191719]/75 leading-relaxed">
            To keep our website authentic, we never display invented testimonials or
            fabricated quotations. You can browse live customer reviews and photos
            directly on our official Google Maps listing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={RESTAURANT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-7 py-3.5 rounded-xl shadow-sm transition-colors"
            >
              <span>View More Reviews on Google</span>
              <ExternalLink className="w-4 h-4 text-[#D6A84B]" />
            </a>
            <a
              href={feedbackWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#591D25]/30 hover:border-[#591D25] text-[#591D25] font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Share Feedback on WhatsApp</span>
            </a>
            <Link
              to="/contact#book-table"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book a Table</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
