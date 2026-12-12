"use client";

import {
  LineIconDignity,
  LineIconMind,
  LineIconScales,
  LineIconShield,
  LineIconVoice,
} from "@/components/EditorialIllustrations";
import { useState } from "react";

const STAGES = [
  {
    step: "01",
    title: "Awareness",
    tagline: "Establishing clear standards across every team.",
    description:
      "Recognising workplace boundaries, statutory rights, and everyday conduct.",
    Icon: LineIconVoice,
  },
  {
    step: "02",
    title: "Understanding",
    tagline: "Where legal clarity meets human empathy.",
    description:
      "Replacing ambiguity with bystander courage and practical case discernment.",
    Icon: LineIconMind,
  },
  {
    step: "03",
    title: "Prevention",
    tagline: "Stronger organisations begin with safer workplaces.",
    description:
      "Proactive leadership training and inclusive norms before harm occurs.",
    Icon: LineIconShield,
  },
  {
    step: "04",
    title: "Accountability",
    tagline: "Respect is non-negotiable.",
    description:
      "Skilled Internal Committees upholding impartial, confidential due process.",
    Icon: LineIconScales,
  },
  {
    step: "05",
    title: "Transformation",
    tagline: "Beyond compliance. Towards enduring trust.",
    description:
      "Workplaces where every professional contributes with confidence and dignity.",
    Icon: LineIconDignity,
  },
];

export function CultureJourney() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGES[activeIdx];

  return (
    <div className="mt-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STAGES.map((stage, idx) => {
          const Icon = stage.Icon;
          const isActive = idx === activeIdx;

          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`flex flex-col items-start p-5 text-left transition-all duration-200 focus:outline-none ${
                isActive ? "card-academy-featured" : "card-academy opacity-85 hover:border-[#6B5512] hover:opacity-100"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-serif text-lg font-bold italic text-[#F2C149]">
                  {stage.step}
                </span>
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "border-[#6B5512] bg-[#F2C149]/15 text-[#FFCF00]"
                      : "border-white/10 bg-[#1F1F1F] text-[#F2C149]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-white">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9A9A9A]">
                {stage.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active stage spotlight bar */}
      <div className="card-academy-featured mt-6 flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
            Stage {current.step} · {current.title}
          </span>
          <p className="mt-1 font-serif text-xl font-bold text-white">
            {current.tagline}
          </p>
        </div>
        <p className="max-w-md text-sm text-[#C9C9C9]">{current.description}</p>
      </div>
    </div>
  );
}
