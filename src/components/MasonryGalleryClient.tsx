"use client";

import { LightboxModal, type LightboxItem } from "@/components/LightboxModal";
import type { GalleryPhoto } from "@/types/portfolio";
import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

const GALLERY_CATEGORIES = [
  "All",
  "Corporate Training",
  "Organisation Visits",
  "Workshops",
  "Speaking & Conferences",
  "Awards & Recognition",
  "Professional Portraits",
  "Media & Publications",
] as const;

export function MasonryGalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return photos;
    return photos.filter((p) => p.category === selectedCategory);
  }, [photos, selectedCategory]);

  const lightboxItems: LightboxItem[] = filtered.map((p) => ({
    src: p.src,
    alt: p.alt,
    caption: p.caption,
    subcaption: `${p.category} • ${p.organisation}`,
  }));

  return (
    <div>
      <div className="card-academy-featured mb-10 flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#F2C149] bg-[#F2C149] text-[#080808] font-semibold"
                    : "border-white/15 bg-[#141414] text-[#C9C9C9] hover:border-[#6B5512] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]">
          {filtered.length} Photographs
        </span>
      </div>

      {/* Uniform Editorial Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="card-academy group flex flex-col overflow-hidden p-3 text-left transition-all duration-200 hover:border-[#6B5512] focus:outline-none focus:ring-2 focus:ring-[#F2C149]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#080808]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                  photo.aspect === "portrait"
                    ? "object-contain p-2 bg-[#080808]"
                    : "object-cover object-top"
                }`}
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0A09]/85 text-[#F2C149] opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  {photo.category} · {photo.organisation}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-[#DCDCDC]">
                  {photo.caption}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
