"use client";

import { LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE_SETTINGS } from "@/data/portfolio-data";
import { ArrowUpRight, Globe, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#141414] text-[#C9C9C9]">
      <div className="gold-hairline mx-auto w-3/4" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity column */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
              Corporate Governance · POSH Compliance · NLP Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white">
              {PROFILE_SETTINGS.name}
            </h2>
            <p className="mt-2 text-sm text-[#DCDCDC]">
              Company Secretary · LLB · Independent Director · Government Certified POSH Trainer · Master Practitioner of NLP
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9A9A9A]">
              Founder Director of{" "}
              <a
                href={PROFILE_SETTINGS.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4F4F4] underline decoration-[#F2C149]/60 underline-offset-4 transition-colors hover:text-[#F2C149]"
              >
                {PROFILE_SETTINGS.companyName}
              </a>
              . Empowering organisations through workplace dignity, ethical governance, and purposeful leadership.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE_SETTINGS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1F1F1F] px-4 py-2 text-xs font-medium text-[#F4F4F4] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#F2C149]" />
                LinkedIn
              </a>
              <a
                href={PROFILE_SETTINGS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1F1F1F] px-4 py-2 text-xs font-medium text-[#F4F4F4] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#F2C149]" />
                WhatsApp
              </a>
              <a
                href={PROFILE_SETTINGS.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1F1F1F] px-4 py-2 text-xs font-medium text-[#F4F4F4] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
              >
                <Globe className="h-3.5 w-3.5 text-[#F2C149]" />
                acms.pro
                <ArrowUpRight className="h-3 w-3 text-[#F2C149]" />
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9C9C9]">
                <li>
                  <Link href="/about" className="transition-colors hover:text-[#F2C149]">
                    About &amp; Timeline
                  </Link>
                </li>
                <li>
                  <Link href="/appointments" className="transition-colors hover:text-[#F2C149]">
                    Appointments
                  </Link>
                </li>
                <li>
                  <Link href="/awards" className="transition-colors hover:text-[#F2C149]">
                    Awards &amp; Credentials
                  </Link>
                </li>
                <li>
                  <Link href="/speaking" className="transition-colors hover:text-[#F2C149]">
                    Speaking &amp; Events
                  </Link>
                </li>
                <li>
                  <Link href="/profile-sheet" className="transition-colors hover:text-[#F2C149]">
                    Executive Profile Sheet
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Areas of Expertise
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9C9C9]">
                <li>
                  <Link href="/expertise/posh-workplace-safety" className="transition-colors hover:text-[#F2C149]">
                    POSH &amp; Workplace Safety
                  </Link>
                </li>
                <li>
                  <Link href="/expertise/corporate-training-nlp" className="transition-colors hover:text-[#F2C149]">
                    Corporate Training &amp; NLP
                  </Link>
                </li>
                <li>
                  <Link href="/expertise/corporate-governance-compliance" className="transition-colors hover:text-[#F2C149]">
                    Governance &amp; Compliance
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="transition-colors hover:text-[#F2C149]">
                    Portfolio &amp; Engagements
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="transition-colors hover:text-[#F2C149]">
                    Insights &amp; Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="transition-colors hover:text-[#F2C149]">
                    Gallery &amp; Media
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#C9C9C9]">
                <li>
                  <a
                    href={`tel:${PROFILE_SETTINGS.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C149]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F2C149]" />
                    {PROFILE_SETTINGS.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE_SETTINGS.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C149]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F2C149]" />
                    {PROFILE_SETTINGS.email}
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/contact"
                    className="btn-academy-outline inline-flex whitespace-nowrap px-4 py-2 text-xs"
                  >
                    Book a Consultation
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Confidentiality & statutory notice */}
        <div className="mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-[#9A9A9A]">
          <p>
            <strong className="font-semibold text-[#F2C149]">
              Privacy &amp; Confidentiality Notice:
            </strong>{" "}
            This website serves as the official professional portfolio for corporate training, governance advisory, and speaking engagements. It is not an official POSH complaint reporting mechanism. Please do not transmit confidential POSH complaints, inquiry records, or sensitive personal allegations through public contact forms.
          </p>
          <div className="mt-5 flex flex-col justify-between gap-2 text-[#9A9A9A] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Pavithra P. All rights reserved.</p>
            <p>Mysuru &amp; Bengaluru, Karnataka, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
