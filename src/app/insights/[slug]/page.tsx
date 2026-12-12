import { PageHeader } from "@/components/PageHeader";
import { ShareArticleBar } from "@/components/ShareArticleBar";
import { INSIGHTS_ARTICLES, PROFILE_SETTINGS } from "@/data/portfolio-data";
import { getInsightBySlug, getInsightsArticles } from "@/lib/cms";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";
import { ArrowLeft, ArrowRight, Clock, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [article.featuredImage],
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getInsightBySlug(slug),
    getInsightsArticles(),
  ]);

  if (!article) notFound();

  const related = allArticles.filter((a) => article.relatedSlugs.includes(a.slug));
  const canonicalUrl = `${SITE_URL}/insights/${article.slug}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights & Case Studies", path: "/insights" },
    { name: article.title, path: `/insights/${article.slug}` },
  ]);
  const articleJsonLd = buildArticleJsonLd(article);

  return (
    <div className="bg-[#12131A]">
      <Script
        id={`article-${article.slug}-breadcrumb`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Script
        id={`article-${article.slug}-jsonld`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <PageHeader
          eyebrow={`${article.kind} · ${article.category}`}
          title={article.title}
          description={article.excerpt}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: article.category },
          ]}
          actions={
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#C9C9C9]">
              <span>
                By <strong className="text-white">{PROFILE_SETTINGS.name}</strong> · {article.dateNote}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F2C149]">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTime}
              </span>
            </div>
          }
        />

        {/* Body + TOC */}
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Sidebar TOC */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="card-academy p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                  Table of Contents
                </h2>
                <nav aria-label="Article table of contents" className="mt-4">
                  <ul className="space-y-2.5 text-sm">
                    {article.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="flex items-start gap-2.5 text-[#C9C9C9] transition-colors hover:text-[#F2C149]"
                        >
                          <span className="text-xs font-semibold text-[#F2C149]">
                            0{idx + 1}
                          </span>
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Author card */}
              <div className="card-academy-featured p-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#6B5512]">
                    <Image
                      src={PROFILE_SETTINGS.heroImage}
                      alt={PROFILE_SETTINGS.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-serif text-lg font-bold text-white">
                      {PROFILE_SETTINGS.name}
                    </div>
                    <div className="text-xs text-[#9A9A9A]">
                      CS, LLB, Independent Director, Govt. Certified POSH Trainer &amp; NLP Master Practitioner
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="btn-academy-primary mt-5 w-full px-4 py-3 text-xs uppercase tracking-[0.1em]"
                >
                  Request Training or Advisory
                </Link>
              </div>

              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] hover:text-[#FFCF00]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Knowledge Hub
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="card-academy-featured mb-8 p-2.5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#080808]">
                <Image
                  src={article.featuredImage}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain p-3"
                />
              </div>
            </div>

            {article.reviewNotice && (
              <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#6B5512] bg-[#1F1F1F] p-4 text-xs leading-relaxed text-[#DCDCDC]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
                <p>{article.reviewNotice}</p>
              </div>
            )}

            <ShareArticleBar title={article.title} url={canonicalUrl} />

            <div className="card-academy mt-8 space-y-10 p-7 sm:p-10">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28">
                  <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-relaxed text-[#C9C9C9]">
                    {sec.body.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-white/10 bg-[#080808] py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="font-serif text-3xl font-bold text-white">
              Related Articles &amp; <em className="italic text-[#FFCF00]">Case Studies</em>
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="card-academy group flex flex-col justify-between p-6 transition-colors hover:border-[#6B5512]"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                      {rel.kind} · {rel.category}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-white group-hover:text-[#FFCF00]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#9A9A9A]">{rel.excerpt}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
