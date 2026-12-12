"use client";

import { ClipReveal, TextReveal } from "@/components/MotionProvider";
import type { ProfileSettings } from "@/types/portfolio";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroAnimatedSection({ profile }: { profile: ProfileSettings }) {
  return (
    <section className="hero-spotlight border-b border-white/10 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
        {/* Left: Executive Identity, Headline & Pill CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#6B5512]/80 bg-[#141414]/90 p-2.5 sm:gap-3 sm:rounded-full sm:p-1.5 sm:pr-4"
          >
            <span className="badge-champagne rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
              ✦ {profile.name}
            </span>
            <span className="text-xs font-medium text-[#DCDCDC]">
              Company Secretary · POSH Trainer · Corporate Consultant
            </span>
          </motion.div>

          <TextReveal eager delay={0.08}>
            <h1 className="type-display mt-7 font-serif font-bold text-white">
              Building Safer Workplaces.
              <br />
              <em className="italic text-[#FFCF00]">Strengthening Organisations.</em>
            </h1>
          </TextReveal>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#DCDCDC] sm:text-lg"
          >
            Empowering people through workplace dignity, ethical governance and purposeful leadership.
          </motion.p>

          {/* Concise Executive Credentials Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: EASE }}
            className="mt-7 border-l-2 border-[#F2C149] pl-4"
          >
            <p className="text-xs font-medium leading-relaxed text-[#C9C9C9] sm:text-sm">
              ACS · LLB · Independent Director · Govt. Certified POSH Trainer (MSME-CFTI) · NLP Master Practitioner
            </p>
          </motion.div>

          {/* Signature Academy Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/portfolio"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-sm"
            >
              <span>Explore My Work</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="btn-academy-outline px-6 py-3.5 text-sm"
            >
              Book a Consultation
            </Link>
          </motion.div>
        </div>

        {/* Right: Framed Portrait Container with Warm Gold Edge & Frosted Tag */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-lg lg:max-w-none">
            <div className="card-academy-featured p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <ClipReveal eager direction="up" delay={0.12}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-[14px] bg-[#141414]">
                  <Image
                    src={profile.heroImage}
                    alt="Pavithra P — Company Secretary, POSH Trainer, Independent Director and Corporate Consultant"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover object-top"
                  />
                </div>
              </ClipReveal>

              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141414]/90 px-4 py-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFC107] text-[#080808]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span className="font-medium text-[#F4F4F4]">
                    Founder Director, {profile.companyName}
                  </span>
                </div>
                <span className="shrink-0 font-semibold text-[#F2C149]">
                  Mysuru &amp; Bengaluru
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
