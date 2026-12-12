"use client";

import { LightboxModal, type LightboxItem } from "@/components/LightboxModal";
import type { AwardItem } from "@/types/portfolio";
import { Award, Maximize2, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function AwardsGalleryClient({ items }: { items: AwardItem[] }) {
  const withImages = items.filter((i) => Boolean(i.image));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = withImages.map((i) => ({
    src: i.image!,
    alt: i.title,
    caption: i.redactionNote ? `${i.description} (${i.redactionNote})` : i.description,
    subcaption: `${i.category} • ${i.issuer}`,
  }));

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((item) => {
          const imgIdx = withImages.findIndex((x) => x.id === item.id);
          return (
            <article
              key={item.id}
              className="card-academy flex flex-col justify-between overflow-hidden p-3 transition-colors hover:border-[#6B5512]"
            >
              <div>
                {item.image ? (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(imgIdx)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#080808] text-left focus:outline-none focus:ring-2 focus:ring-[#F2C149]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="badge-champagne absolute right-3 top-3 px-3 py-1 text-[10px] uppercase tracking-[0.12em]">
                      <Maximize2 className="h-3 w-3" />
                      Inspect
                    </span>
                  </button>
                ) : (
                  <div className="flex h-44 items-center justify-center rounded-[12px] bg-[#080808]">
                    <Award className="h-10 w-10 text-[#F2C149]" />
                  </div>
                )}

                <div className="px-4 pt-6 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                      {item.category}
                    </span>
                    {item.dateNote && (
                      <span className="text-xs font-medium text-[#9A9A9A]">
                        {item.dateNote}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#C9C9C9]">
                    {item.issuer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9A9A9A]">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.redactionNote && (
                <div className="mx-4 mb-4 flex items-start gap-2.5 rounded-xl border border-[#6B5512]/70 bg-[#1F1F1F] p-3.5 text-xs leading-relaxed text-[#DCDCDC]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                  <span>{item.redactionNote}</span>
                </div>
              )}
            </article>
          );
        })}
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
