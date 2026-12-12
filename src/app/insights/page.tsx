import { InsightsExplorer } from "@/components/InsightsExplorer";
import { PageHeader } from "@/components/PageHeader";
import { getInsightsArticles } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Insights & Case Studies | POSH Law, SME Funding & Governance",
  description:
    "Knowledge hub by Pavithra P covering SHe-Box registration compliance, Institutional vs. Non-Institutional SME Funding, ICSI Mysuru e-Magazine, and non-confidential corporate training case studies.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await getInsightsArticles();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights & Case Studies", path: "/insights" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="insights-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Knowledge Hub"
        title="Insights, Compliance Briefings & Case Studies"
        description="Legal awareness briefs, SME capital-structuring perspectives, and non-confidential training implementation case studies."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights & Case Studies" },
        ]}
      />

      <div className="border-b border-white/10 bg-[#141414]">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 py-4 text-xs leading-relaxed text-[#DCDCDC] sm:px-8 lg:px-10">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
          <p>
            <strong className="text-[#F2C149]">POSH Confidentiality Commitment:</strong>{" "}
            In strict compliance with Section 16 of the POSH Act, 2013, all case studies published here pertain strictly to non-confidential training programmes, curriculum design, or public corporate briefings—never actual complaint details, inquiry proceedings, or party identities.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <InsightsExplorer articles={articles} />
        </div>
      </section>
    </div>
  );
}
