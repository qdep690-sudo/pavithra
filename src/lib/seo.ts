import { PROFILE_SETTINGS } from "@/data/portfolio-data";
import { SITE_URL } from "@/lib/site-config";
import type { InsightArticle, SpeakingEvent } from "@/types/portfolio";

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE_SETTINGS.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE_SETTINGS.heroImage}`,
    jobTitle:
      "Company Secretary, Independent Director, Government Certified POSH Trainer & Master Practitioner of NLP",
    worksFor: {
      "@type": "Organization",
      name: PROFILE_SETTINGS.companyName,
      url: PROFILE_SETTINGS.companyUrl,
    },
    email: PROFILE_SETTINGS.email,
    telephone: PROFILE_SETTINGS.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mysuru & Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [PROFILE_SETTINGS.linkedinUrl, PROFILE_SETTINGS.companyUrl],
    knowsAbout: [
      "Prevention of Sexual Harassment (POSH) Act, 2013",
      "Internal Complaints Committee (ICC) Training",
      "Neuro-Linguistic Programming (NLP)",
      "Corporate Governance & Companies Act Compliance",
      "Secretarial Audits & Independent Directorship",
      "Corporate Stress Management & Leadership Development",
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(article: InsightArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.featuredImage}`,
    author: {
      "@type": "Person",
      name: PROFILE_SETTINGS.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: PROFILE_SETTINGS.companyName,
      url: PROFILE_SETTINGS.companyUrl,
    },
    mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`,
  };
}

export function buildEventJsonLd(event: SpeakingEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.eventName,
    description: event.description,
    image: `${SITE_URL}${event.image}`,
    location: event.location
      ? {
          "@type": "Place",
          name: event.location,
        }
      : undefined,
    performer: {
      "@type": "Person",
      name: PROFILE_SETTINGS.name,
    },
  };
}
