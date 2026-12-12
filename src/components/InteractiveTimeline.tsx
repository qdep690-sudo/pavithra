"use client";

import type { TimelineMilestone } from "@/types/portfolio";
import { motion } from "framer-motion";
import { useState } from "react";

const CATEGORIES = [
  "All",
  "Education",
  "Corporate Leadership",
  "Entrepreneurship",
  "Certification & Awards",
  "Speaking",
] as const;

export function InteractiveTimeline({
  milestones,
}: {
  milestones: TimelineMilestone[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeId, setActiveId] = useState<string>(milestones[0]?.id ?? "");

  const filtered =
    selectedCategory === "All"
      ? milestones
      : milestones.filter((m) => m.category === selectedCategory);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                const first =
                  cat === "All"
                    ? milestones[0]
                    : milestones.find((m) => m.category === cat);
                if (first) setActiveId(first.id);
              }}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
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

      <div className="relative space-y-5 pl-7 sm:pl-10">
        {/* Static timeline spine */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-2 w-px bg-white/15"
        />

        {filtered.map((item, idx) => {
          const isActive = activeId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
              onViewportEnter={() => setActiveId(item.id)}
              className="relative"
            >
              <span
                className={`absolute -left-[28px] top-6 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[40px] ${
                  isActive
                    ? "border-[#FFCF00] bg-[#FFC107]"
                    : "border-[#6B5512] bg-[#141414]"
                }`}
              />

              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`w-full p-6 text-left transition-all duration-200 ${
                  isActive ? "card-academy-featured" : "card-academy hover:border-[#6B5512]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                    {item.periodLabel}
                  </span>
                  <span className="badge-champagne px-2.5 py-0.5 text-[10px] tracking-[0.12em]">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#C9C9C9]">
                  {item.organisation}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9A9A]">
                  {item.description}
                </p>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
