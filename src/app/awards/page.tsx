import { AwardsGalleryClient } from "@/components/AwardsGalleryClient";
import { PageHeader } from "@/components/PageHeader";
import { getAwardsAndCredentials } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Awards, Certifications & Recognition | Pavithra P",
  description:
    "Government Certified POSH Trainer (MSME-CFTI Chennai), Saadhak 2023 Award from HAL Management Academy, Rotary Mysore Midtown Power Couple feature, and NLP Master Practitioner credentials.",
  alternates: { canonical: "/awards" },
};

export default async function AwardsPage() {
  const awards = await getAwardsAndCredentials();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Awards & Recognition", path: "/awards" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="awards-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Verified Honours & Credentials"
        title="Awards, Certifications & Media Recognition"
        description="Select any certificate, award photograph, or publication to inspect an approved full-screen preview. Personal registration identifiers, signatures, and verification QR codes are thoughtfully redacted to protect credential integrity."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Awards & Recognition" },
        ]}
      />

      <section className="border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <AwardsGalleryClient items={awards} />
        </div>
      </section>

      <section className="bg-[#080808] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="card-academy-featured flex flex-col items-start justify-between gap-6 p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                Executive Dossier
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Need a Printable Credential &amp; Speaker Profile?
              </h2>
            </div>
            <Link
              href="/profile-sheet"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>View Profile Sheet</span>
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
