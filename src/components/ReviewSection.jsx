import { Star, ExternalLink, Sparkles, Coffee, Utensils, Wind } from "lucide-react";
import { motion } from "framer-motion";
import { RESTAURANT_INFO } from "../data/restaurantInfo";

const THEME_ICONS = [Utensils, Coffee, Sparkles, Wind];

export default function ReviewSection({
  heading = "Good Food. Happy Customers.",
  buttonText = "Read Customer Reviews",
  compact = false,
}) {
  return (
    <section
      className={`${compact ? "py-16" : "py-20"} bg-[#EDE3D5]/55 border-y border-[#EDE3D5]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D87532] mb-2">
              Guest Experience &amp; Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#191719]">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-[#191719]/75 mt-2 max-w-2xl">
              Summary of what diners appreciate most when visiting Kakarla&apos;s Kitchen
              in Kurnool.
            </p>
          </div>

          {/* 4.5 / 5 Rating Badge */}
          <div className="inline-flex items-center gap-4 bg-[#591D25] text-[#FFF8EF] px-6 py-4 rounded-2xl shadow-md self-start lg:self-auto">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-3xl font-bold text-[#D6A84B]">
                  {RESTAURANT_INFO.rating}
                </span>
                <span className="text-sm text-[#EDE3D5]/80">
                  / {RESTAURANT_INFO.ratingOutOf}
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-[#EDE3D5]/80 mt-0.5">
                Customer Rating
              </p>
            </div>
            <div className="flex items-center gap-1" aria-label="4.5 out of 5 stars">
              {[...Array(4)].map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-[#D6A84B] text-[#D6A84B]"
                />
              ))}
              <Star className="w-4 h-4 fill-[#D6A84B]/50 text-[#D6A84B]" />
            </div>
          </div>
        </div>

        {/* Verified Themes Grid (No fabricated quotes or fake reviewer names) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESTAURANT_INFO.reviewThemes.map((theme, index) => {
            const Icon = THEME_ICONS[index % THEME_ICONS.length];
            return (
              <motion.div
                key={theme.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-[#FFF8EF] border border-[#EDE3D5] rounded-2xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#591D25]/10 text-[#591D25] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#191719] mb-2">
                    {theme.title}
                  </h3>
                  <p className="text-sm text-[#191719]/75 leading-relaxed">
                    {theme.detail}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#EDE3D5] text-[11px] uppercase tracking-wider font-medium text-[#D87532]">
                  Frequently Appreciated
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFF8EF] border border-[#EDE3D5] rounded-2xl p-5 sm:p-6">
          <p className="text-sm text-[#191719]/80 text-center sm:text-left">
            Want to read verified diner reviews from Google Maps or share your own visit?
          </p>
          <a
            href={RESTAURANT_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors shrink-0"
          >
            <span>{buttonText}</span>
            <ExternalLink className="w-4 h-4 text-[#D6A84B]" />
          </a>
        </div>
      </div>
    </section>
  );
}
