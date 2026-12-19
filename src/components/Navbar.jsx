import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RESTAURANT_INFO } from "../data/restaurantInfo";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useSolidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? "bg-[#591D25]/98 backdrop-blur-md shadow-lg border-b border-[#D6A84B]/20 py-3"
          : "bg-gradient-to-b from-[#191719]/80 via-[#191719]/40 to-transparent py-4 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Kakarla's Kitchen Home"
        >
          <div className="w-10 h-10 rounded-xl bg-[#D6A84B] text-[#191719] flex items-center justify-center font-serif font-bold text-xl shadow-md transition-transform duration-300 group-hover:scale-105">
            K
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#FFF8EF] leading-none">
              Kakarla&apos;s Kitchen
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#D6A84B] mt-1 font-medium">
              Kurnool
            </span>
          </div>
        </Link>

        {/* Desktop Center Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-sm font-medium tracking-wide transition-colors duration-200 py-1 ${
                  isActive
                    ? "text-[#D6A84B]"
                    : "text-[#FFF8EF]/90 hover:text-[#D6A84B]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D6A84B] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFF8EF]/85 hover:text-[#D6A84B] transition-colors px-2 py-1"
            aria-label={`Call ${RESTAURANT_INFO.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#D6A84B]" />
            <span>{RESTAURANT_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/contact#book-table"
            className="inline-flex items-center gap-2 bg-[#D6A84B] hover:bg-[#D87532] text-[#191719] hover:text-[#FFF8EF] font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md transition-all duration-200"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book a Table</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFF8EF]/10 text-[#FFF8EF] hover:bg-[#FFF8EF]/20 transition-colors"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#43141A] border-t border-[#D6A84B]/20"
          >
            <nav
              className="px-4 py-4 flex flex-col gap-1"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#591D25] text-[#D6A84B]"
                        : "text-[#FFF8EF]/90 hover:bg-[#591D25]/60"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#FFF8EF]/10 flex flex-col gap-2">
                <Link
                  to="/contact#book-table"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D6A84B] text-[#191719] font-semibold text-sm px-5 py-3 rounded-lg"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book a Table</span>
                </Link>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#D6A84B]/40 text-[#FFF8EF] font-medium text-sm px-5 py-2.5 rounded-lg"
                >
                  <Phone className="w-4 h-4 text-[#D6A84B]" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
