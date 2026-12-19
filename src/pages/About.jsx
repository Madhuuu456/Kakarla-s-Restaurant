import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Utensils,
  Wind,
  CarFront,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { RestaurantPhotoCard } from "../components/GalleryGrid";
import { RESTAURANT_SPACE_PHOTOS } from "../data/galleryData";
import { RESTAURANT_INFO } from "../data/restaurantInfo";

const ABOUT_PILLARS = [
  {
    icon: Utensils,
    title: "1. Our Food Philosophy",
    body: "We focus on honest, satisfying flavours that bring people back—from rich, aromatic non-veg and vegetarian biryanis to crisp starters, mini biryani options, and refreshing tea.",
  },
  {
    icon: CheckCircle2,
    title: "2. What Makes Us Special",
    body: "Whether you prefer chicken, mutton, prawns, or egg biryanis, or vegetarian favourites made with paneer, mushroom, baby corn, and gobi, every guest finds a plate to enjoy at approachable prices.",
  },
  {
    icon: Users,
    title: "3. Our Dining Experience",
    body: "Built around unhurried hospitality for families, college students, couples, working professionals, and travellers passing through Kurnool—with peaceful vibes from 6:00 AM to 11:00 PM daily.",
  },
  {
    icon: Wind,
    title: "4. Our Restaurant Environment",
    body: "Choose between cool air-conditioned indoor dining with bright, comfortable seating or our breezy outdoor seating area, backed by convenient roadside parking along Nandikotkur Road.",
  },
];

const KEY_HIGHLIGHTS = [
  "Wide variety of biryanis & starters",
  "Dedicated vegetarian & non-vegetarian options",
  "Comfortable indoor & outdoor seating",
  "Air-conditioned dining hall",
  "Dedicated parking availability",
  "Convenient Nandikotkur Road location",
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Page Hero Header */}
      <section className="bg-[#591D25] text-[#FFF8EF] py-16 sm:py-20 border-b border-[#D6A84B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-4"
          >
            <span className="inline-block text-xs uppercase tracking-[0.22em] font-semibold text-[#D6A84B]">
              About Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
              Welcome to Kakarla&apos;s Kitchen
            </h1>
            <p className="text-base sm:text-lg text-[#EDE3D5]/90 leading-relaxed">
              Kakarla&apos;s Kitchen is a food destination in Kurnool, bringing together
              a variety of biryanis, vegetarian dishes, starters, and everyday
              favourites. Designed for casual dining and enjoyable gatherings, our
              space welcomes families, friends, students, and food lovers looking for
              a satisfying meal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Four Core Sections */}
      <section className="py-16 sm:py-20 bg-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-[#EDE3D5]/45 border border-[#EDE3D5] rounded-2xl p-7 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#591D25] text-[#D6A84B] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#191719] mb-3">
                    {pillar.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#191719]/80 leading-relaxed">
                    {pillar.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities & Highlights */}
      <section className="py-16 bg-[#EDE3D5]/55 border-y border-[#EDE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D87532]">
                Dining Comfort
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#191719]">
                {RESTAURANT_INFO.altHeadline}
              </h2>
              <p className="text-sm sm:text-base text-[#191719]/75 leading-relaxed">
                Located at {RESTAURANT_INFO.shortAddress}, we aim to make every visit
                comfortable, affordable, and memorable.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2">
                {KEY_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-[#191719]">
                    <CheckCircle2 className="w-4 h-4 text-[#591D25] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4 text-[#D6A84B]" />
                </Link>
                <Link
                  to="/contact#book-table"
                  className="inline-flex items-center gap-2 border border-[#591D25]/30 hover:border-[#591D25] text-[#591D25] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <span>Book a Table</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {RESTAURANT_SPACE_PHOTOS.slice(0, 4).map((photo) => (
                <RestaurantPhotoCard
                  key={photo.id}
                  item={photo}
                  className="min-h-[240px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Quick Strip */}
      <section className="py-12 bg-[#191719] text-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#591D25] text-[#D6A84B] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Visit Kakarla&apos;s Kitchen</h3>
              <p className="text-sm text-[#EDE3D5]/80 mt-1">{RESTAURANT_INFO.address}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="inline-flex items-center gap-2 text-xs text-[#D6A84B] bg-[#FFF8EF]/5 px-3.5 py-2 rounded-lg border border-[#FFF8EF]/10">
              <CarFront className="w-4 h-4" />
              <span>Parking Available</span>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              <span>Contact &amp; Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
