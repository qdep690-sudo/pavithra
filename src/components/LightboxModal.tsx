"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeIndex !== null && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-[#6B5512] bg-[#141414] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141414] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
              <span>
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#6B5512] bg-[#1F1F1F] text-[#FFC107] transition-colors hover:bg-[#FFC107] hover:text-[#080808]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-[#080808] p-4 sm:p-6">
              <div className="relative h-[62vh] w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 1024px"
                  className="object-contain"
                  priority
                />
              </div>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    className="group absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#6B5512] bg-[#141414] p-2.5 text-[#F2C149] transition-colors hover:bg-[#F2C149] hover:text-[#080808]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    className="group absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#6B5512] bg-[#141414] p-2.5 text-[#F2C149] transition-colors hover:bg-[#F2C149] hover:text-[#080808]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {(item.caption || item.subcaption) && (
              <div className="border-t border-white/10 bg-[#141414] px-6 py-4 text-white">
                {item.subcaption && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                    {item.subcaption}
                  </p>
                )}
                {item.caption && (
                  <p className="mt-1 text-sm leading-relaxed text-[#DCDCDC]">
                    {item.caption}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
