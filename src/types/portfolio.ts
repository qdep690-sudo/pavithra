export type PublishStatus = "published" | "draft";

export interface ProfileSettings {
  name: string;
  designations: string[];
  headline: string;
  tagline: string;
  shortBio: string;
  fullBio: string[];
  philosophy: string;
  vision: string;
  mission: string;
  phone: string;
  email: string;
  whatsappUrl: string;
  companyName: string;
  companyUrl: string;
  linkedinUrl: string;
  location: string;
  heroImage: string;
  secondaryPortrait: string;
}

export interface ImpactStat {
  id: string;
  value: number | null;
  suffix: string;
  displayText?: string;
  label: string;
  sourceNote: string;
  order: number;
}

export interface OrganisationAssociation {
  id: string;
  name: string;
  shortMark: string;
  context: string;
}

export interface Appointment {
  id: string;
  organisation: string;
  role: string;
  category: "External POSH Committee" | "Board & Governance" | "Advisory & Mentoring";
  status: "reported-active" | "past" | "status-unconfirmed";
  location?: string;
  periodNote?: string;
  summary: string;
  entities?: string[];
  image?: string;
  isLowResImage?: boolean;
  published: boolean;
}

export type PortfolioCategory =
  | "POSH Training"
  | "Internal Committee Workshops"
  | "Professional Appointments"
  | "Corporate Visits"
  | "NLP & Leadership"
  | "Corporate Governance"
  | "Digital Learning Projects"
  | "Speaking Engagements"
  | "Awards & Recognition";

export interface PortfolioEntry {
  id: string;
  slug: string;
  organisation: string;
  title: string;
  category: PortfolioCategory;
  secondaryCategories?: PortfolioCategory[];
  dateNote?: string;
  location?: string;
  featuredImage: string;
  isLowResImage?: boolean;
  galleryImages: string[];
  summary: string;
  overview: string;
  objectives: string[];
  topicsCovered: string[];
  methodology: string | string[];
  highlights: string[];
  outcomes: string[];
  referenceLinks?: { label: string; url: string }[];
  relatedSlugs: string[];
  featured: boolean;
  published: boolean;
}

export interface SpeakingEvent {
  id: string;
  slug: string;
  title: string;
  eventName: string;
  role: string;
  dateNote?: string;
  location?: string;
  status: "past" | "upcoming";
  image: string;
  description: string;
  topics: string[];
  highlights: string[];
  published: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  dateNote?: string;
  category: "Certification" | "Award" | "Media Feature" | "Academic & Professional";
  description: string;
  image?: string;
  redactionNote?: string;
  published: boolean;
}

export type InsightCategory =
  | "POSH Law"
  | "Workplace Safety"
  | "Corporate Governance"
  | "Leadership"
  | "NLP"
  | "Personal Effectiveness"
  | "SME Funding"
  | "Regulatory Compliance";

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  kind: "Article" | "Case Study";
  category: InsightCategory;
  dateNote: string;
  readingTime: string;
  featuredImage: string;
  excerpt: string;
  reviewNotice?: string;
  sections: {
    id: string;
    heading: string;
    body: string[];
  }[];
  relatedSlugs: string[];
  featured: boolean;
  published: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  organisation: string;
  category:
    | "Corporate Training"
    | "Organisation Visits"
    | "Workshops"
    | "Speaking & Conferences"
    | "Awards & Recognition"
    | "Professional Portraits"
    | "Media & Publications";
  aspect: "landscape" | "portrait" | "square";
  published: boolean;
}

export interface ApprovedFeedback {
  id: string;
  sourceName: string;
  sourceRole: string;
  quote: string;
  context: string;
  published: boolean;
}

export interface TimelineMilestone {
  id: string;
  periodLabel: string;
  title: string;
  organisation: string;
  description: string;
  category: "Education" | "Corporate Leadership" | "Entrepreneurship" | "Certification & Awards" | "Speaking";
}

export interface ExpertiseVertical {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  overview: string;
  disclaimerNote?: string;
  targetAudience: string[];
  services: {
    name: string;
    description: string;
    bookingStatus: "Active Offering" | "Confirm Availability";
  }[];
  objectives: string[];
  methodology: string[];
  relatedPortfolioSlugs: string[];
  heroImage: string;
}
