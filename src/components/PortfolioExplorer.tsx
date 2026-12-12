"use client";

import { PORTFOLIO_CATEGORIES } from "@/data/portfolio-data";
import type { PortfolioEntry } from "@/types/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export function PortfolioExplorer({ entries }: { entries: PortfolioEntry[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory ||
        item.secondaryCategories?.includes(selectedCategory as never);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        item.organisation,
        item.title,
        item.summary,
        item.category,
        item.location ?? "",
        ...item.topicsCovered,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [entries, selectedCategory, query]);

  return (
    <div>
      {/* Search + Category Controls */}
      <div className="card-academy-featured p-5 sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-lg flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9A9A]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search organisation, topic, or city (e.g. HAL, POSH)..."
              aria-label="Search portfolio engagements"
              className="w-full rounded-xl border border-white/15 bg-[#080808] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-[#9A9A9A] focus:border-[#F2C149] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9A9A] hover:text-[#F2C149]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9A9A9A]">
            Showing <strong className="text-[#F2C149]">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "Engagement" : "Engagements"}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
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
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="card-academy mt-12 p-12 text-center">
          <p className="font-serif text-2xl font-bold text-white">
            No matching engagements found.
          </p>
          <p className="mt-2 text-sm text-[#9A9A9A]">
            Try clearing the search query or selecting another category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="btn-academy-outline mt-5 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.26, delay: Math.min(idx * 0.02, 0.16) }}
              >
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="card-academy group flex h-full flex-col justify-between overflow-hidden p-3 transition-all duration-200 hover:border-[#6B5512]"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#080808]">
                      <Image
                        src={item.featuredImage}
                        alt={`${item.organisation} — ${item.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                          item.isLowResImage
                            ? "object-contain bg-[#080808] p-3"
                            : "object-cover object-top"
                        }`}
                      />
                      <span className="badge-champagne absolute left-3 top-3 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                        {item.category}
                      </span>
                    </div>

                    <div className="px-3 pt-5 pb-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                        {item.organisation}
                      </p>
                      <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FFCF00]">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#9A9A9A]">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#9A9A9A]">
                        {item.location ? (
                          <>
                            <MapPin className="h-3.5 w-3.5 text-[#F2C149]" />
                            {item.location}
                          </>
                        ) : (
                          item.dateNote ?? "Documented Mandate"
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#F2C149]">
                        Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
