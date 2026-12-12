import { MasonryGalleryClient } from "@/components/MasonryGalleryClient";
import { PageHeader } from "@/components/PageHeader";
import { getGalleryPhotos } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Gallery & Media | Corporate Training, Summits & Recognition",
  description:
    "Editorial photography archive of Pavithra P across corporate POSH workshops, organisation visits, NLP training sessions, national conventions, awards, and media features.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const photos = await getGalleryPhotos();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery & Media", path: "/gallery" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="gallery-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Visual Archive"
        title="Gallery & Media Highlights"
        description="Authentic field and stage photography from corporate engagements, ICC workshops, summits, and media publications. Click any photograph for full-screen inspection."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery & Media" }]}
      />

      <section className="border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MasonryGalleryClient photos={photos} />
        </div>
      </section>

      <section className="bg-[#080808] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="card-academy-featured flex flex-col items-start justify-between gap-6 p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                Documented Engagements
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Explore Full Engagement Dossiers &amp; Case Outcomes
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>Explore Portfolio</span>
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
