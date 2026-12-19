import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Flame,
  Leaf,
  Armchair,
  CarFront,
  ArrowRight,
  Navigation,
  Users,
  Sparkles,
  Clock,
} from "lucide-react";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import FoodCard from "../components/FoodCard";
import ReviewSection from "../components/ReviewSection";
import { RestaurantPhotoCard } from "../components/GalleryGrid";
import { POPULAR_DISHES } from "../data/menuData";
import { RESTAURANT_SPACE_PHOTOS } from "../data/galleryData";
import { RESTAURANT_INFO } from "../data/restaurantInfo";

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Delicious Biryani",
    description: "A selection of flavourful biryanis for every appetite.",
  },
  {
    icon: Leaf,
    title: "Vegetarian Choices",
    description:
      "Enjoy paneer, mushroom, baby corn, and vegetable specialties.",
  },
  {
    icon: Armchair,
    title: "Comfortable Dining",
    description: "A welcoming space for friends, couples, and families.",
  },
  {
    icon: CarFront,
    title: "Convenient Parking",
    description: "Parking facilities for a more convenient visit.",
  },
];

const EXPERIENCE_BLOCKS = [
  {
    icon: Users,
    title: "Family Dining",
    description:
      "Spacious air-conditioned indoor seating and peaceful surroundings suited for relaxed family lunches and weekend dinners.",
    photo: RESTAURANT_SPACE_PHOTOS.find((p) => p.id === "interior-chairs"),
  },
  {
    icon: Sparkles,
    title: "Friends & Gatherings",
    description:
      "Catch up over steaming biryanis, crispy starters, and refreshing tea in our inviting indoor or outdoor seating areas.",
    photo: RESTAURANT_SPACE_PHOTOS.find((p) => p.id === "outdoor-seating"),
  },
  {
    icon: Clock,
    title: "Quick & Satisfying Meals",
    description:
      "Open daily from 6:00 AM to 11:00 PM with mini biryani options and convenient Nandikotkur Road access for students and travellers.",
    photo: RESTAURANT_SPACE_PHOTOS.find((p) => p.id === "night-lighting"),
  },
];

export default function Home() {
  const aboutPhotos = RESTAURANT_SPACE_PHOTOS.slice(0, 2);

  return (
    <div>
      {/* B. Hero Section */}
      <Hero />

      {/* C. Quick Highlights Section */}
      <section className="py-16 sm:py-20 bg-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Popular Dishes Section */}
      <section className="py-16 sm:py-20 bg-[#EDE3D5]/45 border-y border-[#EDE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D87532] mb-2">
                Signature Selections
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#191719]">
                Made to Make You Crave More
              </h2>
              <p className="text-sm sm:text-base text-[#191719]/75 mt-2">
                Explore some of the favourites from our kitchen.
              </p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#591D25] hover:text-[#D87532] transition-colors self-start md:self-auto"
            >
              <span>View Complete Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_DISHES.map((dish, idx) => (
              <FoodCard key={dish.id} dish={dish} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-md transition-colors"
            >
              <span>View Complete Menu</span>
              <ArrowRight className="w-4 h-4 text-[#D6A84B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* E. About Preview */}
      <section className="py-16 sm:py-24 bg-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D87532]">
                Our Story &amp; Space
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#191719] leading-tight">
                More Than Just a Meal
              </h2>
              <p className="text-base text-[#191719]/80 leading-relaxed">
                At Kakarla&apos;s Kitchen, good food and good company come together.
                We bring together a variety of biryanis, vegetarian specialties,
                delicious starters, and satisfying meals in a welcoming dining space.
                Whether you&apos;re catching up with friends, enjoying a family meal,
                or stopping by for a quick bite, there&apos;s always something to
                enjoy.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-[#EDE3D5]/60 p-4 border border-[#EDE3D5]">
                  <p className="font-serif text-lg font-bold text-[#591D25]">
                    Indoor &amp; Outdoor
                  </p>
                  <p className="text-xs text-[#191719]/75 mt-1">
                    Air-conditioned dining &amp; open-air seating
                  </p>
                </div>
                <div className="rounded-xl bg-[#EDE3D5]/60 p-4 border border-[#EDE3D5]">
                  <p className="font-serif text-lg font-bold text-[#591D25]">
                    6 AM – 11 PM
                  </p>
                  <p className="text-xs text-[#191719]/75 mt-1">
                    Open every day in Kalluru, Kurnool
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#D6A84B]" />
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {aboutPhotos.map((photo) => (
                <RestaurantPhotoCard
                  key={photo.id}
                  item={photo}
                  className="min-h-[280px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Customer Experience Section */}
      <section className="py-16 sm:py-20 bg-[#191719] text-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D6A84B] mb-2">
              Designed for Every Occasion
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFF8EF]">
              Your Time. Your People. Your Favourite Food.
            </h2>
            <p className="text-sm sm:text-base text-[#EDE3D5]/80 mt-3 leading-relaxed">
              Experience a peaceful dining atmosphere and welcoming environment for
              every kind of outing in Kurnool.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERIENCE_BLOCKS.map((block, idx) => {
              const Icon = block.icon;
              return (
                <motion.div
                  key={block.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#FFF8EF]/5 border border-[#FFF8EF]/10 rounded-2xl overflow-hidden flex flex-col"
                >
                  {block.photo && (
                    <RestaurantPhotoCard
                      item={block.photo}
                      className="h-56 rounded-none border-0 border-b border-[#FFF8EF]/10"
                    />
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="w-10 h-10 rounded-xl bg-[#D6A84B]/15 text-[#D6A84B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#FFF8EF] mb-2">
                      {block.title}
                    </h3>
                    <p className="text-sm text-[#EDE3D5]/80 leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Customer Reviews */}
      <ReviewSection
        heading="Good Food. Happy Customers."
        buttonText="Read Customer Reviews"
      />

      {/* H. Final CTA Banner */}
      <section className="py-16 sm:py-20 bg-[#591D25] text-[#FFF8EF] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,168,75,0.18),_transparent_55%)] pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6A84B]">
            {RESTAURANT_INFO.tagline}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
            Your Next Favourite Meal Is Waiting.
          </h2>
          <p className="text-base sm:text-lg text-[#EDE3D5]/90 max-w-xl mx-auto">
            Bring your friends and family. Let&apos;s make your next meal memorable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg transition-colors"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={RESTAURANT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFF8EF]/10 hover:bg-[#FFF8EF]/20 text-[#FFF8EF] border border-[#FFF8EF]/25 font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#D6A84B]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
