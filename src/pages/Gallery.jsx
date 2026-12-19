import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import GalleryGrid from "../components/GalleryGrid";
import { RESTAURANT_SPACE_PHOTOS } from "../data/galleryData";
import { FOOD_IMAGES } from "../data/menuData";

const GALLERY_CATEGORIES = [
  "All",
  "Food & Specialties",
  "Restaurant Interior",
  "Outdoor Dining",
  "Restaurant Ambience",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const allItems = useMemo(() => {
    const foodGalleryItems = [
      {
        id: "food-hero-biryani",
        title: "Signature Handi Biryani",
        category: "Food & Specialties",
        description:
          "Steaming aromatic biryani layered with spiced meat, caramelized onions, fresh mint, raita, and salan.",
        src: FOOD_IMAGES.heroBiryani,
        aspect: "wide",
      },
      {
        id: "food-chicken-dum",
        title: "Chicken Dum Biryani",
        category: "Food & Specialties",
        description:
          "Slow-cooked Chicken Dum Biryani garnished with crispy fried onions and served with cool raita.",
        src: FOOD_IMAGES.chickenDumBiryani,
        aspect: "standard",
      },
      {
        id: "food-chicken-roast",
        title: "Chicken Roast Biryani",
        category: "Food & Specialties",
        description:
          "Flavourful biryani rice topped with richly spiced, curry-leaf roasted chicken.",
        src: FOOD_IMAGES.chickenRoastBiryani,
        aspect: "standard",
      },
      {
        id: "food-lollipop",
        title: "Chicken Lollipop Biryani",
        category: "Food & Specialties",
        description:
          "Golden spiced biryani paired with glazed crispy chicken lollipops.",
        src: FOOD_IMAGES.lollipopBiryani,
        aspect: "standard",
      },
      {
        id: "food-mutton",
        title: "Mutton Biryani",
        category: "Food & Specialties",
        description:
          "Tender slow-cooked mutton layered with saffron-kissed basmati rice and whole spices.",
        src: FOOD_IMAGES.muttonBiryani,
        aspect: "standard",
      },
    ].filter((item) => Boolean(item.src));

    return [...foodGalleryItems, ...RESTAURANT_SPACE_PHOTOS];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allItems]);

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
              Visual Showcase
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold">
              Photo Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#EDE3D5]/90 leading-relaxed">
              Explore our signature biryanis alongside spaces from Kakarla&apos;s
              Kitchen—indoor air-conditioned dining, outdoor seating, signage, and
              evening lighting. Click any photograph for a full-screen preview.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="py-12 sm:py-16 bg-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#EDE3D5]"
            role="tablist"
            aria-label="Gallery Categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#591D25] text-[#FFF8EF] shadow-sm"
                      : "bg-[#EDE3D5]/70 text-[#191719]/80 hover:bg-[#EDE3D5]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <GalleryGrid items={filteredItems} />
        </div>
      </section>
    </div>
  );
}
