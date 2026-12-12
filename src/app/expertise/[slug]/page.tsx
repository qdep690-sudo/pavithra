import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { EXPERTISE_VERTICALS, getPortfolioEntries } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

export function generateStaticParams() {
  return EXPERTISE_VERTICALS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = EXPERTISE_VERTICALS.find((v) => v.slug === slug);
  if (!vertical) return {};
  return {
    title: `${vertical.title} | Pavithra P`,
    description: vertical.tagline,
    alternates: { canonical: `/expertise/${vertical.slug}` },
  };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = EXPERTISE_VERTICALS.find((v) => v.slug === slug);
  if (!vertical) notFound();

  const allPortfolio = await getPortfolioEntries();
  const relatedEngagements = allPortfolio.filter((p) =>
    vertical.relatedPortfolioSlugs.includes(p.slug)
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Expertise", path: "/expertise" },
    { name: vertical.title, path: `/expertise/${vertical.slug}` },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id={`expertise-${vertical.slug}-breadcrumb`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow={vertical.eyebrow}
        title={vertical.title}
        description={vertical.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Expertise", href: "/expertise" },
          { label: vertical.title },
        ]}
        actions={
          <Link
            href="/contact"
            className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
          >
            <span>Request Programme Proposal</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        }
        aside={
          <div className="card-academy-featured p-2.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#080808]">
              <Image
                src={vertical.heroImage}
                alt={vertical.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        }
      />

      {/* Disclaimer if present */}
      {vertical.disclaimerNote && (
        <div className="border-b border-white/10 bg-[#141414]">
          <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 py-4 text-xs leading-relaxed text-[#DCDCDC] sm:px-8 lg:px-10">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
            <p>{vertical.disclaimerNote}</p>
          </div>
        </div>
      )}

      {/* Overview & Offerings */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Practice Overview"
              title="Scope & Institutional"
              highlight="Relevance"
              description={vertical.overview}
            />

            <div className="card-academy mt-8 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                Target Audience
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DCDCDC]">
                {vertical.targetAudience.map((aud) => (
                  <li key={aud} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold text-white">
              Advisory &amp; Programme Offerings
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {vertical.services.map((srv) => (
                <div
                  key={srv.name}
                  className="card-academy flex flex-col justify-between p-6"
                >
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        srv.bookingStatus === "Active Offering"
                          ? "badge-champagne"
                          : "rounded-lg border border-[#6B5512] bg-[#1F1F1F] text-[#F2C149]"
                      }`}
                    >
                      {srv.bookingStatus}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-bold text-white">
                      {srv.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9A9A]">
                      {srv.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Objectives & Methodology */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="card-academy-featured p-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
              Programme Objectives
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              What Organisations Achieve
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#DCDCDC]">
              {vertical.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-academy-featured p-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
              Delivery Methodology
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              How Sessions Are Structured
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#DCDCDC]">
              {vertical.methodology.map((meth) => (
                <li key={meth} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC107]" />
                  <span>{meth}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Portfolio Engagements */}
      <section className="bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Documented Precedents"
            title="Related Corporate"
            highlight="Engagements"
          />

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {relatedEngagements.map((item) => (
              <Link
                key={item.id}
                href={`/portfolio/${item.slug}`}
                className="card-academy group flex flex-col overflow-hidden p-3 transition-all hover:border-[#6B5512]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#080808]">
                  <Image
                    src={item.featuredImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                      item.isLowResImage ? "object-contain p-3 bg-[#080808]" : "object-cover object-top"
                    }`}
                  />
                </div>
                <div className="px-3 pt-5 pb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                    {item.organisation}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-white group-hover:text-[#FFCF00]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#9A9A9A]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
