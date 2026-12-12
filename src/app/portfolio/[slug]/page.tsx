import { EngagementGallery } from "@/components/EngagementGallery";
import { PageHeader } from "@/components/PageHeader";
import { PORTFOLIO_ENTRIES } from "@/data/portfolio-data";
import { getPortfolioBySlug, getPortfolioEntries } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

export function generateStaticParams() {
  return PORTFOLIO_ENTRIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getPortfolioBySlug(slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — ${entry.organisation}`,
    description: entry.summary,
    alternates: { canonical: `/portfolio/${entry.slug}` },
    openGraph: {
      title: `${entry.title} | ${entry.organisation}`,
      description: entry.summary,
      images: [entry.featuredImage],
    },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [entry, allEntries] = await Promise.all([
    getPortfolioBySlug(slug),
    getPortfolioEntries(),
  ]);

  if (!entry) notFound();

  const related = allEntries.filter((e) => entry.relatedSlugs.includes(e.slug));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: entry.organisation, path: `/portfolio/${entry.slug}` },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id={`portfolio-${entry.slug}-breadcrumb`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow={`${entry.category} · ${entry.organisation}`}
        title={entry.title}
        description={entry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: entry.organisation },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#C9C9C9]">
            {entry.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#F2C149]" />
                {entry.location}
              </span>
            )}
            {entry.dateNote && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#F2C149]" />
                {entry.dateNote}
              </span>
            )}
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] hover:text-[#FFCF00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Engagements
            </Link>
          </div>
        }
        aside={
          <div>
            <div className="card-academy-featured p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#080808]">
                <Image
                  src={entry.featuredImage}
                  alt={`${entry.organisation} — ${entry.title}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={
                    entry.isLowResImage
                      ? "object-contain p-6 bg-[#080808]"
                      : "object-cover object-top"
                  }
                />
              </div>
            </div>
            {entry.isLowResImage && (
              <p className="mt-2 text-[11px] text-[#9A9A9A]">
                Framed from original portfolio source file.
              </p>
            )}
          </div>
        }
      />

      {/* Main Dossier Body */}
      <section className="border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="space-y-8 lg:col-span-8">
            <div className="card-academy p-7 sm:p-9">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Engagement Overview
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white">
                Context &amp; Delivery
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C9C9C9]">
                {entry.overview}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="card-academy p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Programme Objectives
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#DCDCDC]">
                  {entry.objectives.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-academy p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Topics Covered
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#DCDCDC]">
                  {entry.topicsCovered.map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC107]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card-academy p-7 sm:p-9">
              <h3 className="font-serif text-2xl font-bold text-white">
                Facilitation Methodology
              </h3>
              {Array.isArray(entry.methodology) ? (
                <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-[#C9C9C9]">
                  {entry.methodology.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2C149]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-base leading-relaxed text-[#C9C9C9]">
                  {entry.methodology}
                </p>
              )}
            </div>

            {entry.galleryImages.length > 0 && (
              <div>
                <h3 className="mb-4 font-serif text-2xl font-bold text-white">
                  Engagement Photographs
                </h3>
                <EngagementGallery
                  images={entry.galleryImages}
                  title={entry.title}
                  organisation={entry.organisation}
                />
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="card-academy-featured p-7 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                <Sparkles className="h-4 w-4 text-[#FFCF00]" />
                Key Highlights
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#DCDCDC]">
                {entry.highlights.map((h) => (
                  <li key={h} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {entry.outcomes.length > 0 && (
              <div className="card-academy p-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Documented Outcomes
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#DCDCDC]">
                  {entry.outcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {entry.referenceLinks && entry.referenceLinks.length > 0 && (
              <div className="card-academy p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Reference Links
                </h3>
                <div className="mt-3 space-y-2">
                  {entry.referenceLinks.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-xs font-medium text-[#DCDCDC] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C149]" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="card-academy-featured p-6">
              <h3 className="font-serif text-xl font-bold text-white">
                Enquire About a Similar Programme
              </h3>
              <p className="mt-2 text-sm text-[#9A9A9A]">
                Customised workshops and advisory scopes are tailored to your organisation&apos;s size and industry context.
              </p>
              <Link
                href="/contact"
                className="btn-academy-primary mt-5 w-full px-5 py-3 text-xs uppercase tracking-[0.1em]"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Engagements */}
      {related.length > 0 && (
        <section className="bg-[#080808] py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="font-serif text-3xl font-bold text-white">
              Related Corporate <em className="italic text-[#FFCF00]">Engagements</em>
            </h2>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/portfolio/${rel.slug}`}
                  className="card-academy group overflow-hidden p-3 transition-colors hover:border-[#6B5512]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#080808]">
                    <Image
                      src={rel.featuredImage}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3 pt-4 pb-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                      {rel.organisation}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-bold text-white group-hover:text-[#FFCF00]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
