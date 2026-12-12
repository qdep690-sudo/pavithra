import { PoshAwarenessEmblem } from "@/components/EditorialIllustrations";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { EXPERTISE_VERTICALS } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Expertise | POSH Training, NLP Leadership & Corporate Governance",
  description:
    "Explore Pavithra P's three practice verticals: POSH Training & Workplace Safety, Corporate Training & NLP Leadership Development, and Corporate Governance & Compliance Advisory.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertiseIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Expertise", path: "/expertise" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="expertise-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Practice Architecture"
        title="Three Practice Verticals. One Purpose."
        description="Statutory POSH training, NLP-based behavioural leadership, and corporate governance advisory aligned around workplace dignity and institutional strength."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Expertise" }]}
        aside={
          <div className="hidden items-center justify-end lg:flex">
            <div className="card-academy-featured flex items-center gap-4 p-5">
              <PoshAwarenessEmblem className="h-16 w-16 shrink-0" />
              <div className="max-w-[180px]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Practice Standard
                </p>
                <p className="mt-1 text-xs font-medium leading-snug text-white">
                  Safety · Governance · Leadership
                </p>
              </div>
            </div>
          </div>
        }
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8 lg:px-10">
          {EXPERTISE_VERTICALS.map((v, index) => (
            <div
              key={v.slug}
              className="card-academy-featured grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-white/10 bg-[#080808]">
                  <Image
                    src={v.heroImage}
                    alt={v.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <SectionHeading
                  eyebrow={v.eyebrow}
                  title={v.title}
                  description={v.overview}
                />

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {v.services.map((s) => (
                    <div key={s.name} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                      <span className="font-medium text-white">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/expertise/${v.slug}`}
                    className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
                  >
                    <span>Detailed Curriculum &amp; Scope</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
