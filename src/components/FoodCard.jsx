import { motion } from "framer-motion";
import { MessageCircle, Star, UtensilsCrossed, Leaf } from "lucide-react";
import { buildDishWhatsAppUrl } from "../data/restaurantInfo";

function DietIndicator({ isVeg }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
        isVeg
          ? "border-emerald-700/40 bg-emerald-50 text-emerald-800"
          : "border-[#591D25]/40 bg-[#591D25]/8 text-[#591D25]"
      }`}
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
    >
      <span
        className={`w-2.5 h-2.5 rounded-xs border flex items-center justify-center ${
          isVeg ? "border-emerald-700" : "border-[#591D25]"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? "bg-emerald-700" : "bg-[#591D25]"
          }`}
        />
      </span>
      {isVeg ? "Veg" : "Non-Veg"}
    </span>
  );
}

export default function FoodCard({ dish, index = 0 }) {
  const title = dish.displayName || dish.name;
  const whatsappUrl = buildDishWhatsAppUrl(title, dish.price);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      className="group bg-[#FFF8EF] border border-[#EDE3D5] hover:border-[#D6A84B]/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE3D5]">
          {dish.image ? (
            <img
              src={dish.image}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col items-center justify-center p-6 text-center relative ${
                dish.isVeg
                  ? "bg-gradient-to-br from-[#EDE3D5] via-[#FFF8EF] to-[#E5D7C3] text-[#191719]"
                  : "bg-gradient-to-br from-[#591D25] via-[#43141A] to-[#191719] text-[#FFF8EF]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-3 rounded-xl border pointer-events-none ${
                  dish.isVeg ? "border-[#591D25]/15" : "border-[#D6A84B]/25"
                }`}
              />
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 ${
                  dish.isVeg
                    ? "bg-[#591D25]/10 text-[#591D25]"
                    : "bg-[#D6A84B]/15 text-[#D6A84B]"
                }`}
              >
                {dish.isVeg ? (
                  <Leaf className="w-5 h-5" />
                ) : (
                  <UtensilsCrossed className="w-5 h-5" />
                )}
              </div>
              <span
                className={`text-[10px] uppercase tracking-[0.22em] font-semibold mb-1 ${
                  dish.isVeg ? "text-[#D87532]" : "text-[#D6A84B]"
                }`}
              >
                {dish.category}
              </span>
              <span className="font-serif text-xl font-bold leading-snug max-w-[85%]">
                {title}
              </span>
            </div>
          )}

          {dish.popular && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-[#191719]/85 backdrop-blur-sm text-[#D6A84B] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D6A84B]/30">
              <Star className="w-3 h-3 fill-[#D6A84B]" />
              Popular
            </span>
          )}

          {typeof dish.price === "number" && (
            <span className="absolute bottom-3 right-3 bg-[#FFF8EF]/95 backdrop-blur-sm text-[#191719] font-bold text-sm px-3 py-1 rounded-lg shadow-sm border border-[#EDE3D5]">
              &#8377;{dish.price}
            </span>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <DietIndicator isVeg={dish.isVeg} />
            <span className="text-[11px] font-medium text-[#191719]/55 uppercase tracking-wider">
              {dish.category}
            </span>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#191719] group-hover:text-[#591D25] transition-colors">
            {title}
          </h3>

          <p className="text-sm text-[#191719]/75 mt-2 leading-relaxed line-clamp-2">
            {dish.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#591D25]/8 hover:bg-[#591D25] text-[#591D25] hover:text-[#FFF8EF] border border-[#591D25]/20 hover:border-[#591D25] font-semibold text-sm px-4 py-2.5 rounded-xl transition-all duration-200"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Order / Enquire</span>
        </a>
      </div>
    </motion.article>
  );
}
