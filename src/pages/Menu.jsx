import { useState, useMemo } from "react";
import { Search, MessageCircle, Info, Utensils } from "lucide-react";
import FoodCard from "../components/FoodCard";
import { MENU_CATEGORIES, MENU_ITEMS } from "../data/menuData";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "../data/restaurantInfo";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("all"); // all | veg | non-veg
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesDiet =
        dietFilter === "all" ||
        (dietFilter === "veg" && item.isVeg) ||
        (dietFilter === "non-veg" && !item.isVeg);
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const enquiryUrl = buildWhatsAppUrl(
    "Hello Kakarla's Kitchen! I would like to enquire about Non-Veg Starters, Mini Biryani, Tea, and today's full dining menu."
  );

  return (
    <div className="pt-20">
      {/* Header Banner */}
      <section className="bg-[#591D25] text-[#FFF8EF] py-14 sm:py-18 border-b border-[#D6A84B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block text-xs uppercase tracking-[0.22em] font-semibold text-[#D6A84B]">
              Digital Menu
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold">
              Our Complete Menu
            </h1>
            <p className="text-sm sm:text-base text-[#EDE3D5]/90 leading-relaxed">
              Explore our verified biryanis and vegetarian starters from the
              Kakarla&apos;s Kitchen menu. Tap{" "}
              <strong className="text-[#FFF8EF]">Order / Enquire</strong> on any dish
              to message us directly on WhatsApp ({RESTAURANT_INFO.phoneDisplay}).
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Category & Search Controls */}
      <section className="sticky top-[64px] z-30 bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#EDE3D5] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Pills */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="Menu Categories"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#591D25] text-[#FFF8EF] shadow-sm"
                        : "bg-[#EDE3D5]/70 text-[#191719]/80 hover:bg-[#EDE3D5]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-[#D6A84B] text-[#191719]"
                          : "bg-[#FFF8EF] text-[#191719]/70"
                      }`}
                    >
                      {categoryCounts[category] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Veg/Non-Veg Toggle */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#191719]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search biryani, paneer, gobi..."
                  aria-label="Search dishes"
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EDE3D5] bg-white text-sm text-[#191719] placeholder:text-[#191719]/45 focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
                />
              </div>

              <div className="inline-flex rounded-xl bg-[#EDE3D5]/70 p-1 shrink-0">
                {[
                  { id: "all", label: "All" },
                  { id: "veg", label: "Veg" },
                  { id: "non-veg", label: "Non-Veg" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      dietFilter === opt.id
                        ? "bg-[#FFF8EF] text-[#591D25] shadow-xs"
                        : "text-[#191719]/70 hover:text-[#191719]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 sm:py-16 bg-[#FFF8EF] min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-[#191719]/70">
                <span>
                  Showing <strong>{filteredItems.length}</strong>{" "}
                  {filteredItems.length === 1 ? "dish" : "dishes"}
                  {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
                </span>
                {(searchQuery || dietFilter !== "all" || activeCategory !== "All") && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setDietFilter("all");
                      setSearchQuery("");
                    }}
                    className="font-semibold text-[#591D25] hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map((dish, idx) => (
                  <FoodCard key={dish.id} dish={dish} index={idx} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 bg-[#EDE3D5]/40 rounded-2xl border border-[#EDE3D5] px-4">
              <Utensils className="w-10 h-10 text-[#591D25]/60 mx-auto mb-3" />
              <h2 className="font-serif text-2xl font-bold text-[#191719]">
                No matching dishes found
              </h2>
              <p className="text-sm text-[#191719]/70 mt-2">
                Try clearing your search or switching category filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setDietFilter("all");
                  setSearchQuery("");
                }}
                className="mt-5 inline-flex items-center justify-center bg-[#591D25] text-[#FFF8EF] text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Show All Menu Items
              </button>
            </div>
          )}

          {/* Honest Notice about Additional / Partially Visible Items & Ordering */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#EDE3D5]/55 border border-[#EDE3D5] rounded-2xl p-6 sm:p-8">
            <div className="lg:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#591D25]">
                <Info className="w-4 h-4 text-[#D87532]" />
                <span>Looking for Non-Veg Starters, Tea, or Mini Biryani?</span>
              </div>
              <p className="text-sm text-[#191719]/80 leading-relaxed">
                Only verified items and prices from the printed menu are listed above.
                For additional in-house items (such as non-veg starters, mini biryani
                portions, or tea availability) and dine-in or takeaway enquiries,
                please reach out directly on WhatsApp or call us. Online payment and
                automated delivery tracking are not offered on this website.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D6A84B]" />
                <span>Ask on WhatsApp</span>
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-[#591D25]/30 hover:border-[#591D25] text-[#591D25] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
