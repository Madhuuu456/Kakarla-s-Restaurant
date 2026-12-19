import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Maximize2, X, FolderOpen } from "lucide-react";

export function RestaurantPhotoCard({ item, onPreview, className = "" }) {
  const hasPhoto = Boolean(item.src);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#EDE3D5] bg-[#191719] shadow-sm ${className}`}
    >
      {hasPhoto ? (
        <>
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191719]/85 via-[#191719]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
          {onPreview && (
            <button
              type="button"
              onClick={() => onPreview(item)}
              aria-label={`Preview ${item.title}`}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#191719]/70 text-[#FFF8EF] hover:bg-[#D6A84B] hover:text-[#191719] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}
        </>
      ) : (
        <div className="w-full h-full min-h-[240px] p-6 flex flex-col justify-between bg-gradient-to-br from-[#591D25] via-[#43141A] to-[#191719] text-[#FFF8EF]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#D6A84B] bg-[#FFF8EF]/10 px-2.5 py-1 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              {item.category}
            </span>
            <span className="text-[11px] text-[#EDE3D5]/60 font-mono">
              Photo Slot
            </span>
          </div>

          <div className="my-4">
            <h3 className="font-serif text-xl font-bold text-[#FFF8EF]">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#EDE3D5]/80 mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          {item.expectedFilename && (
            <div className="pt-3 border-t border-[#FFF8EF]/15 flex items-center gap-2 text-[11px] text-[#D6A84B]/90">
              <FolderOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                Add <code className="text-[#FFF8EF]">src/assets/restaurant/{item.expectedFilename}</code>
              </span>
            </div>
          )}
        </div>
      )}

      {hasPhoto && (
        <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFF8EF]">
          <span className="inline-block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#D6A84B] mb-1">
            {item.category}
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-xs text-[#EDE3D5]/85 mt-1 line-clamp-2">
              {item.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function GalleryGrid({ items }) {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[270px]">
        {items.map((item, idx) => {
          const spanClass =
            item.aspect === "wide"
              ? "sm:col-span-2 lg:col-span-2"
              : item.aspect === "tall"
              ? "row-span-2 sm:row-span-1 lg:row-span-2"
              : "";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              className={spanClass}
            >
              <RestaurantPhotoCard
                item={item}
                onPreview={item.src ? setSelectedItem : null}
                className="h-full"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#191719]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#191719] rounded-2xl overflow-hidden border border-[#D6A84B]/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#191719]/80 text-[#FFF8EF] hover:bg-[#D6A84B] hover:text-[#191719] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="p-5 bg-[#191719] text-[#FFF8EF] border-t border-[#FFF8EF]/10">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D6A84B] font-semibold">
                  {selectedItem.category}
                </span>
                <h3 className="font-serif text-xl font-bold mt-0.5">
                  {selectedItem.title}
                </h3>
                {selectedItem.description && (
                  <p className="text-sm text-[#EDE3D5]/80 mt-1">
                    {selectedItem.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
