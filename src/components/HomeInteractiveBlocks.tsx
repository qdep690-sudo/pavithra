"use client";

import { LightboxModal, type LightboxItem } from "@/components/LightboxModal";
import { Reveal } from "@/components/MotionProvider";
import type { GalleryPhoto } from "@/types/portfolio";
import { ArrowRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function HomeGalleryPreview({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const previewPhotos = photos.slice(0, 6);

  const lightboxItems: LightboxItem[] = previewPhotos.map((p) => ({
    src: p.src,
    alt: p.alt,
    caption: p.caption,
    subcaption: `${p.category} • ${p.organisation}`,
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {previewPhotos.map((photo, idx) => (
          <Reveal key={photo.id} delay={idx * 0.04} y={12}>
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="card-academy group flex h-full w-full flex-col overflow-hidden p-3 text-left transition-all duration-200 hover:border-[#6B5512] focus:outline-none focus:ring-2 focus:ring-[#F2C149]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#080808]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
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
              <div className="px-2 pt-4 pb-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F2C149]">
                  {photo.category} · {photo.organisation}
                </span>
                <p className="mt-1 line-clamp-2 text-sm font-medium text-white">
                  {photo.caption}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/gallery"
          className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.12em]"
        >
          View Complete Media Gallery
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
