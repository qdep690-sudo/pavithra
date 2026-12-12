"use client";

import {
  APPOINTMENTS,
  EXPERTISE_VERTICALS,
  IMPACT_STATS,
  PROFILE_SETTINGS,
  SPEAKING_EVENTS,
} from "@/data/portfolio-data";
import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";

export default function ProfileSheetPage() {
  return (
    <div className="min-h-screen bg-[#12131A] py-10 print:bg-white print:py-0">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149] hover:text-[#FFCF00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to About
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-academy-primary shrink-0 whitespace-nowrap px-5 py-2.5 text-xs uppercase tracking-[0.1em]"
          >
            <Printer className="h-4 w-4" />
            Save / Print as PDF
          </button>
        </div>

        <article className="card-academy-featured p-8 shadow-sm sm:p-12 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
          <header className="border-b-2 border-[#F2C149] pb-6 print:border-[#142338]">
            <h1 className="font-serif text-4xl font-bold text-white print:text-[#142338]">
              {PROFILE_SETTINGS.name}
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] print:text-[#525C68]">
              {PROFILE_SETTINGS.designations.join("  ·  ")}
            </p>
            <p className="mt-3 text-sm text-[#C9C9C9] print:text-[#525C68]">
              Phone: {PROFILE_SETTINGS.phone} · Email: {PROFILE_SETTINGS.email} · Website:{" "}
              {PROFILE_SETTINGS.companyUrl} · {PROFILE_SETTINGS.location}
            </p>
          </header>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149] print:text-[#142338]">
              Executive Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#DCDCDC] print:text-[#1E2733]">
              {PROFILE_SETTINGS.shortBio}
            </p>
          </section>

          <section className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 sm:grid-cols-4 print:border-[#DFD7C8]">
            {IMPACT_STATS.map((s) => (
              <div key={s.id}>
                <div className="font-serif text-2xl font-bold italic text-[#FFCF00] print:text-[#142338]">
                  {s.displayText ?? `${s.value}${s.suffix}`}
                </div>
                <div className="text-xs text-[#9A9A9A] print:text-[#525C68]">{s.label}</div>
              </div>
            ))}
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149] print:text-[#142338]">
              Core Practice Verticals
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {EXPERTISE_VERTICALS.map((v) => (
                <div
                  key={v.slug}
                  className="rounded-xl border border-white/10 bg-[#141414] p-4 print:border-[#DFD7C8] print:bg-[#F5F0E6]"
                >
                  <h3 className="font-serif text-base font-bold text-white print:text-[#142338]">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9A9A] print:text-[#525C68]">
                    {v.tagline}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149] print:text-[#142338]">
              Selected Appointments &amp; Board Associations
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#C9C9C9] print:text-[#1E2733]">
              {APPOINTMENTS.map((a) => (
                <li key={a.id}>
                  <strong className="text-white print:text-[#142338]">{a.organisation}</strong> — {a.role}
                  {a.location ? ` (${a.location})` : ""}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149] print:text-[#142338]">
              Notable Speaking &amp; Institutional Platforms
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#C9C9C9] print:text-[#1E2733]">
              {SPEAKING_EVENTS.map((e) => (
                <li key={e.id}>
                  <strong className="text-white print:text-[#142338]">{e.eventName}</strong> — {e.role}
                  {e.dateNote ? ` (${e.dateNote})` : ""}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
