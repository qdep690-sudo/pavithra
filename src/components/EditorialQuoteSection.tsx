"use client";

import { TextReveal } from "@/components/MotionProvider";

export function EditorialQuoteSection({
  quote,
  kicker,
}: {
  quote: string;
  kicker: string;
  variant?: "beige" | "navy";
}) {
  return (
    <section className="border-b border-white/10 bg-[#080808] py-16 text-center md:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="gold-hairline mx-auto mb-6 w-28"
        />

        <TextReveal>
          <blockquote className="font-serif text-2xl font-normal leading-snug text-white sm:text-3xl lg:text-4xl">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </TextReveal>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
          {kicker}
        </p>
      </div>
    </section>
  );
}
