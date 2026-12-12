"use client";

import { LightboxModal, type LightboxItem } from "@/components/LightboxModal";
import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function EngagementGallery({
  images,
  title,
  organisation,
}: {
  images: string[];
  title: string;
  organisation: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items: LightboxItem[] = images.map((src, i) => ({
    src,
    alt: `${organisation} — ${title} (Photo ${i + 1})`,
    caption: title,
    subcaption: organisation,
  }));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="card-academy group relative aspect-[4/3] overflow-hidden p-1.5 text-left focus:outline-none focus:ring-2 focus:ring-[#F2C149]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#080808]">
              <Image
                src={src}
                alt={`${organisation} — ${title} (${idx + 1})`}
                fill
                sizes="(max-width: 640px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0A09]/85 text-[#F2C149] opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
