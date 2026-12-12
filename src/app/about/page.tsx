import { ExpandableText } from "@/components/ExpandableText";
import { InteractiveTimeline } from "@/components/InteractiveTimeline";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { TIMELINE_MILESTONES, getAwardsAndCredentials, getProfileSettings } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight, Award, BookOpen, Building2, FileDown, GraduationCap, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Pavithra P | Biography, Credentials & Career Timeline",
  description:
    "Explore the professional biography, academic qualifications, Company Secretary & Independent Director experience, Founder journey at Accrescent Managed Services, and career timeline of Pavithra P.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [profile, awards] = await Promise.all([
    getProfileSettings(),
    getAwardsAndCredentials(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="about-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="About Pavithra P"
        title="Expertise With Purpose. Leadership With Integrity."
        description={profile.shortBio}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        actions={
          <>
            <Link
              href="/profile-sheet"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <FileDown className="h-4 w-4" />
              <span>Printable Profile Sheet</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              href="/contact"
              className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
            >
              Book a Consultation
            </Link>
          </>
        }
        aside={
          <div className="card-academy-featured p-2.5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[14px] bg-[#080808]">
              <Image
                src={profile.heroImage}
                alt="Pavithra P portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        }
      />

      {/* Biography & Credentials */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Professional Biography"
              title="From Boardroom Governance to"
              highlight="Transformative Training"
            />
            <div className="card-academy mt-8 p-7 sm:p-9">
              <ExpandableText
                preview={profile.fullBio[0]}
                details={profile.fullBio.slice(1)}
                labelMore="Read Full Biography"
                labelLess="Collapse Biography"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="card-academy p-7">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                <GraduationCap className="h-4 w-4 text-[#FFCF00]" />
                Academic &amp; Statutory Credentials
              </div>
              <ul className="mt-5 space-y-3 text-sm text-[#C9C9C9]">
                <li className="border-b border-white/10 pb-2.5">
                  <strong className="text-white">Bachelor of Commerce (B.Com)</strong> — University of Mysore
                </li>
                <li className="border-b border-white/10 pb-2.5">
                  <strong className="text-white">Bachelor of Laws (LLB)</strong> — University of Mysore
                </li>
                <li className="border-b border-white/10 pb-2.5">
                  <strong className="text-white">Associate Company Secretary (ACS)</strong> — ICSI, Mysore Chapter
                </li>
                <li className="border-b border-white/10 pb-2.5">
                  <strong className="text-white">Independent Director</strong> — Listed &amp; Unlisted Board Governance
                </li>
                <li className="border-b border-white/10 pb-2.5">
                  <strong className="text-white">Government Certified POSH Trainer</strong> — MSME-CFTI, Chennai (May 2022)
                </li>
                <li>
                  <strong className="text-white">Master Practitioner of NLP</strong> — Certified by Dr. Mangesh Dash
                </li>
              </ul>
            </div>

            <div className="card-academy-featured p-7 text-white">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                <Building2 className="h-4 w-4 text-[#FFCF00]" />
                Accrescent Managed Services Pvt. Ltd.
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#DCDCDC]">
                As Founder Director of Accrescent Managed Services Private Limited ({" "}
                <a
                  href={profile.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2C149] underline decoration-[#F2C149]/60 underline-offset-4 hover:text-[#FFCF00]"
                >
                  acms.pro
                </a>{" "}
                ), Pavithra leads a multidisciplinary practice integrating statutory legal compliance, secretarial audits, virtual CFO &amp; startup advisory, POSH governance, and NLP-informed corporate training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy, Vision & Mission */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Philosophy, Vision &"
            highlight="Mission"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="card-academy-featured p-7">
              <ShieldCheck className="h-6 w-6 text-[#F2C149]" />
              <h3 className="mt-4 font-serif text-2xl font-bold text-white">
                Philosophy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C9C9]">
                {profile.philosophy}
              </p>
            </div>

            <div className="card-academy-featured p-7">
              <BookOpen className="h-6 w-6 text-[#F2C149]" />
              <h3 className="mt-4 font-serif text-2xl font-bold text-white">
                Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C9C9]">
                {profile.vision}
              </p>
            </div>

            <div className="card-academy-featured p-7">
              <Award className="h-6 w-6 text-[#F2C149]" />
              <h3 className="mt-4 font-serif text-2xl font-bold text-white">
                Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C9C9]">
                {profile.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Career Timeline */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Career Milestones"
            title="Career & Leadership"
            highlight="Timeline"
            description="Filter milestones across academic foundation, corporate governance leadership, entrepreneurship, certifications, and national speaking engagements."
          />

          <div className="mt-10">
            <InteractiveTimeline milestones={TIMELINE_MILESTONES} />
          </div>
        </div>
      </section>

      {/* Awards & Next Steps */}
      <section className="bg-[#080808] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="card-academy-featured flex flex-col items-start justify-between gap-6 p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                {awards.length} Verified Credentials &amp; Honours Documented
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
                Explore Certificates, Appointments &amp; Case Engagements
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/awards"
                className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
              >
                <span>Awards &amp; Certificates</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/portfolio"
                className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
              >
                Explore Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
