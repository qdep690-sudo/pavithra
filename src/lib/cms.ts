import {
  APPOINTMENTS,
  APPROVED_FEEDBACK,
  AWARDS_AND_CREDENTIALS,
  EXPERTISE_VERTICALS,
  GALLERY_PHOTOS,
  IMPACT_STATS,
  INSIGHTS_ARTICLES,
  ORGANISATION_ASSOCIATIONS,
  PORTFOLIO_ENTRIES,
  PROFILE_SETTINGS,
  SPEAKING_EVENTS,
  TIMELINE_MILESTONES,
} from "@/data/portfolio-data";
import type {
  Appointment,
  ApprovedFeedback,
  AwardItem,
  GalleryPhoto,
  ImpactStat,
  InsightArticle,
  PortfolioEntry,
  ProfileSettings,
  SpeakingEvent,
} from "@/types/portfolio";

export function getProfileSettings(): ProfileSettings {
  return PROFILE_SETTINGS;
}

export function getImpactStats(): ImpactStat[] {
  return [...IMPACT_STATS].sort((a, b) => a.order - b.order);
}

export function getAppointments(): Appointment[] {
  return APPOINTMENTS.filter((a) => a.published);
}

export function getPortfolioEntries(): PortfolioEntry[] {
  return PORTFOLIO_ENTRIES.filter((p) => p.published);
}

export function getPortfolioBySlug(slug: string): PortfolioEntry | undefined {
  return PORTFOLIO_ENTRIES.find((p) => p.published && p.slug === slug);
}

export function getSpeakingEvents(): SpeakingEvent[] {
  return SPEAKING_EVENTS.filter((s) => s.published);
}

export function getAwardsAndCredentials(): AwardItem[] {
  return AWARDS_AND_CREDENTIALS.filter((a) => a.published);
}

export function getInsightsArticles(): InsightArticle[] {
  return INSIGHTS_ARTICLES.filter((i) => i.published);
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS_ARTICLES.find((i) => i.published && i.slug === slug);
}

export function getGalleryPhotos(): GalleryPhoto[] {
  return GALLERY_PHOTOS.filter((g) => g.published);
}

export function getApprovedFeedback(): ApprovedFeedback[] {
  return APPROVED_FEEDBACK.filter((f) => f.published);
}

export {
  EXPERTISE_VERTICALS,
  ORGANISATION_ASSOCIATIONS,
  TIMELINE_MILESTONES,
};
