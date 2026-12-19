import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, CalendarCheck } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantInfo";
import { FOOD_IMAGES } from "../data/menuData";

export default function Hero() {
  const heroBg = FOOD_IMAGES.heroBiryani;
  const featuredDishImg = FOOD_IMAGES.chickenDumBiryani || heroBg;

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center bg-[#191719] text-[#FFF8EF] overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
      {/* Full-width background biryani image with dark readability overlay */}
      {heroBg && (
        <motion.img
          src={heroBg}
          alt="Aromatic South Indian Biryani served at Kakarla's Kitchen in Kurnool"
          initial={{ scale: 1.08, opacity: 0.5 }}
          animate={{ scale: 1.02, opacity: 0.35 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#191719]/95 via-[#43141A]/85 to-[#191719]/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#191719] via-transparent to-[#191719]/60"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#591D25]/90 border border-[#D6A84B]/40 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#D6A84B]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A84B]">
                YOUR FOOD DESTINATION IN KURNOOL
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[#FFF8EF]">
              Every Bite Tells a{" "}
              <span className="text-[#D6A84B] italic font-semibold">
                Delicious Story.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#EDE3D5]/90 leading-relaxed max-w-2xl">
              From flavour-packed biryanis and delicious starters to comforting meals
              and refreshing tea, discover food that makes every visit memorable.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg transition-all duration-200"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact#book-table"
                className="inline-flex items-center justify-center gap-2 bg-[#FFF8EF]/10 hover:bg-[#FFF8EF]/20 text-[#FFF8EF] border border-[#FFF8EF]/25 font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl backdrop-blur-xs transition-all duration-200"
              >
                <CalendarCheck className="w-4 h-4 text-[#D6A84B]" />
                <span>Book Your Table</span>
              </Link>
            </div>

            {/* Trust Indicator & Location */}
            <div className="pt-4 border-t border-[#FFF8EF]/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#EDE3D5]/90">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#D6A84B]/20 text-[#D6A84B]">
                  <Star className="w-3.5 h-3.5 fill-[#D6A84B]" />
                </span>
                <span className="font-semibold text-[#FFF8EF]">
                  &#9733; {RESTAURANT_INFO.rating} Customer Rating
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D87532]" />
                <span>{RESTAURANT_INFO.city}.</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Featured Chicken Biryani Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-[#D6A84B]/30 -rotate-2 pointer-events-none"
              />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#D6A84B]/40 bg-[#591D25]"
              >
                {featuredDishImg ? (
                  <img
                    src={featuredDishImg}
                    alt="Signature Chicken Dum Biryani at Kakarla's Kitchen"
                    className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] lg:aspect-[5/4] bg-gradient-to-br from-[#591D25] to-[#191719] flex items-center justify-center p-8 text-center">
                    <p className="font-serif text-2xl text-[#D6A84B]">
                      Signature Chicken Dum Biryani
                    </p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#191719]/95 via-[#191719]/65 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6A84B] font-semibold">
                      Kitchen Favourite
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-bold text-[#FFF8EF]">
                      Chicken Dum Biryani
                    </p>
                  </div>
                  <span className="bg-[#D6A84B] text-[#191719] font-bold text-sm px-3 py-1.5 rounded-lg shrink-0">
                    &#8377;190
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
