"use client";

import {
  LineIconScales,
  LineIconShield,
  LineIconVoice,
  PoshAwarenessEmblem,
} from "@/components/EditorialIllustrations";
import { Reveal } from "@/components/MotionProvider";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const POSH_PILLARS = [
  {
    num: "01",
    badge: "PREVENTION",
    title: "Prevention",
    subtitle: "Awareness Before Harm",
    description:
      "Equipping employees, managers, and leadership teams with clear legal literacy on workplace boundaries, digital conduct, and bystander responsibility.",
    Icon: LineIconVoice,
  },
  {
    num: "02",
    badge: "PROHIBITION",
    title: "Prohibition",
    subtitle: "Respect Is Non-Negotiable",
    description:
      "Establishing unambiguous behavioural standards, leadership accountability, and visible statutory policies under the POSH Act, 2013.",
    Icon: LineIconShield,
  },
  {
    num: "03",
    badge: "REDRESSAL",
    title: "Redressal",
    subtitle: "Impartial Due Process",
    description:
      "Strengthening Internal Complaints Committees (ICCs) with natural justice protocols, confidential documentation, and External Member oversight.",
    Icon: LineIconScales,
  },
];

export function InteractivePoshPillars() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="border-b border-white/10 bg-[#12131A] py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
              Beyond Compliance · Towards Culture
            </span>
            <h2 className="type-h2 mt-3 font-serif font-normal text-white">
              Safety Is a Right. <em className="italic text-[#FFCF00]">Dignity at Work, Always.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C9C9C9]">
              Compliance is the statutory baseline; institutional trust is the outcome. Every workplace requires clear preventive education, firm boundaries, and fair redressal mechanisms.
            </p>
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
            <div className="card-academy-featured flex items-center gap-4 p-4">
              <PoshAwarenessEmblem className="h-16 w-16 shrink-0" />
              <div className="text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Practice Emblem
                </p>
                <p className="mt-1 text-xs leading-snug text-[#DCDCDC]">
                  Illustrative mark symbolising workplace safety, protection &amp; equality
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Statutory Pillars */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {POSH_PILLARS.map((pillar, idx) => {
            const Icon = pillar.Icon;
            const isActive = activeIdx === idx;
            return (
              <Reveal key={pillar.num} delay={idx * 0.06} y={12}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex h-full w-full flex-col justify-between p-7 text-left transition-all duration-200 focus:outline-none ${
                    isActive ? "card-academy-featured" : "card-academy hover:border-[#6B5512]"
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-3xl font-bold italic text-[#F2C149]">
                          {pillar.num}
                        </span>
                        <span className="badge-champagne px-2.5 py-0.5 text-[10px] tracking-[0.14em]">
                          {pillar.badge}
                        </span>
                      </div>
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? "border-[#6B5512] bg-[#F2C149]/15 text-[#FFCF00]"
                            : "border-white/10 bg-[#1F1F1F] text-[#F2C149]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#C9C9C9]">
                    {pillar.description}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#9A9A9A]">
            POSH Act, 2013 · Employee Sensitisation · ICC Capability Workshops
          </p>
          <Link
            href="/expertise/posh-workplace-safety"
            className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
          >
            <span>Explore POSH Practice</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
