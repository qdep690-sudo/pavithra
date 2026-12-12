import {
  EXPERTISE_VERTICALS,
  INSIGHTS_ARTICLES,
  PORTFOLIO_ENTRIES,
} from "@/data/portfolio-data";
import { SITE_URL } from "@/lib/site-config";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/expertise",
    "/appointments",
    "/portfolio",
    "/speaking",
    "/awards",
    "/insights",
    "/gallery",
    "/contact",
    "/profile-sheet",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const expertiseEntries: MetadataRoute.Sitemap = EXPERTISE_VERTICALS.map(
    (v) => ({
      url: `${SITE_URL}/expertise/${v.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO_ENTRIES.filter(
    (p) => p.published
  ).map((p) => ({
    url: `${SITE_URL}/portfolio/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const insightEntries: MetadataRoute.Sitemap = INSIGHTS_ARTICLES.filter(
    (a) => a.published
  ).map((a) => ({
    url: `${SITE_URL}/insights/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticEntries,
    ...expertiseEntries,
    ...portfolioEntries,
    ...insightEntries,
  ];
}
