import { PageHeader } from "@/components/PageHeader";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { getPortfolioEntries } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Portfolio & Professional Engagements | POSH, NLP & Governance",
  description:
    "Filterable portfolio of documented POSH training batches, ICC workshops, External Committee appointments, NLP sessions, and governance engagements across Infosys, HAL, Sonovision Aetos, Balfour Beatty, Charles River, L&T, and more.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const entries = await getPortfolioEntries();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Portfolio & Engagements", path: "/portfolio" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="portfolio-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Documented Work Archive"
        title="Portfolio & Corporate Engagements"
        description="Explore documented POSH training mandates, ICC capability workshops, External Committee appointments, NLP cohorts, and corporate governance engagements."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <PortfolioExplorer entries={entries} />
        </div>
      </section>

      <section className="bg-[#080808] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="card-academy-featured flex flex-col items-start justify-between gap-6 p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                Bespoke Programmes
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Plan a POSH, ICC, or Leadership Engagement for Your Organisation
              </h2>
            </div>
            <Link
              href="/contact"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>Book a Consultation</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
