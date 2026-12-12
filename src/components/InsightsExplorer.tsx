"use client";

import { INSIGHT_CATEGORIES } from "@/data/portfolio-data";
import type { InsightArticle } from "@/types/portfolio";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export function InsightsExplorer({ articles }: { articles: InsightArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedKind, setSelectedKind] = useState<"All" | "Article" | "Case Study">("All");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const catOk = selectedCategory === "All" || a.category === selectedCategory;
      const kindOk = selectedKind === "All" || a.kind === selectedKind;
      return catOk && kindOk;
    });
  }, [articles, selectedCategory, selectedKind]);

  return (
    <div>
      <div className="card-academy-featured p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "All", label: "All Formats" },
                { value: "Article", label: "Articles" },
                { value: "Case Study", label: "Case Studies" },
              ] as const
            ).map((k) => (
              <button
                key={k.value}
                type="button"
                onClick={() => setSelectedKind(k.value)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  selectedKind === k.value
                    ? "border-[#F2C149] bg-[#F2C149] text-[#080808]"
                    : "border-white/15 bg-[#141414] text-[#C9C9C9] hover:border-[#6B5512] hover:text-white"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#9A9A9A]">
            {filtered.length} {filtered.length === 1 ? "Entry" : "Entries"}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {INSIGHT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "border-[#6B5512] bg-[#F2C149]/15 text-[#FFCF00]"
                  : "border-white/10 bg-[#141414] text-[#C9C9C9] hover:border-[#6B5512] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card-academy mt-10 p-10 text-center">
          <p className="font-serif text-2xl font-bold text-white">
            No articles or case studies match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedKind("All");
            }}
            className="btn-academy-outline mt-4 px-5 py-2 text-xs uppercase tracking-[0.12em]"
          >
            Show All Publications
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/insights/${item.slug}`}
              className="card-academy group flex flex-col justify-between overflow-hidden p-3 transition-all duration-200 hover:border-[#6B5512]"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#080808]">
                  <Image
                    src={item.featuredImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="badge-champagne absolute left-3 top-3 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                    {item.kind}
                  </span>
                </div>

                <div className="px-3 pt-5 pb-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2C149]">
                    <span>{item.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#9A9A9A]">
                      <Clock className="h-3 w-3 text-[#F2C149]" />
                      {item.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-serif text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FFCF00]">
                    {item.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#9A9A9A]">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-3 pb-3">
                <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    Read {item.kind}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
