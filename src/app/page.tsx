import { CultureJourney } from "@/components/CultureJourney";
import {
  LineIconMind,
  LineIconScales,
  LineIconShield,
} from "@/components/EditorialIllustrations";
import { EditorialQuoteSection } from "@/components/EditorialQuoteSection";
import { HeroAnimatedSection } from "@/components/HeroAnimatedSection";
import { HomeGalleryPreview } from "@/components/HomeInteractiveBlocks";
import { InteractivePoshPillars } from "@/components/InteractivePoshPillars";
import {
  AnimatedCounter,
  ClipReveal,
  Reveal,
} from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ORGANISATION_ASSOCIATIONS,
  getApprovedFeedback,
  getAwardsAndCredentials,
  getGalleryPhotos,
  getImpactStats,
  getInsightsArticles,
  getPortfolioEntries,
  getProfileSettings,
  getSpeakingEvents,
} from "@/lib/cms";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  Mic,
  Quote,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EXPERTISE_CARDS = [
  {
    slug: "posh-workplace-safety",
    number: "01",
    badge: "WORKPLACE SAFETY",
    title: "POSH & Workplace Safety",
    description:
      "Statutory compliance and workplace dignity under the POSH Act, 2013—bridging legal precision with empathetic facilitation.",
    points: [
      "Employee & Leadership Sensitisation (85+ Batches)",
      "ICC Skill-Building & Mock Inquiry Simulations",
      "External IC Member Representation & LMS Modules",
    ],
    cta: "Explore POSH Practice",
    Icon: LineIconShield,
  },
  {
    slug: "corporate-training-nlp",
    number: "02",
    badge: "LEADERSHIP & NLP",
    title: "Corporate Training & Leadership",
    description:
      "Evidence-informed behavioural and leadership development applying Neuro-Linguistic Programming (NLP) and cognitive resilience.",
    points: [
      "NLP for Executive Presence & Team Alignment",
      "Stress Resilience & Cognitive Effectiveness",
      "6-Week Metapsychology Hacks & Goal Architecture",
    ],
    cta: "Explore Training & NLP",
    Icon: LineIconMind,
  },
  {
    slug: "corporate-governance-compliance",
    number: "03",
    badge: "GOVERNANCE",
    title: "Corporate Governance & Compliance",
    description:
      "Company Secretary, Companies Act compliance, secretarial audits, and boardroom governance from incorporation through IPO readiness.",
    points: [
      "Company Secretary & Statutory Compliance Advisory",
      "Secretarial Audits & IPO-Readiness Structuring",
      "Independent Directorship & SME Funding Counsel",
    ],
    cta: "Explore Governance Advisory",
    Icon: LineIconScales,
  },
];

export default function HomePage() {
  const profile = getProfileSettings();
  const stats = getImpactStats();
  const portfolio = getPortfolioEntries();
  const awards = getAwardsAndCredentials();
  const speaking = getSpeakingEvents();
  const insights = getInsightsArticles();
  const gallery = getGalleryPhotos();
  const feedback = getApprovedFeedback();

  const leadEngagement =
    portfolio.find((p) => p.slug === "sonovision-icc-workshop") ?? portfolio[0];
  const secondaryEngagements = [
    portfolio.find((p) => p.slug === "hal-posh-lms"),
    portfolio.find((p) => p.slug === "infosys-mysuru-posh-committee"),
    portfolio.find((p) => p.slug === "jubilant-stress-management"),
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));

  const featuredInsights = insights.slice(0, 3);
  const featuredAwards = awards.slice(0, 4);
  const featuredSpeaking = speaking.slice(0, 3);

  return (
    <div className="bg-[#12131A]">
      {/* 01 — PROFESSIONAL HERO */}
      <HeroAnimatedSection profile={profile} />

      {/* 02 — PROFESSIONAL ASSOCIATIONS & ENGAGEMENTS */}
      <section className="border-b border-white/10 bg-[#12131A] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-3 pb-7 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Institutional Footprint
              </span>
              <h2 className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
                Professional Associations &amp; <em className="italic text-[#FFCF00]">Engagements</em>
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#9A9A9A]">
              Organisations featured across documented POSH training, External IC appointments, and corporate leadership engagements.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ORGANISATION_ASSOCIATIONS.map((org) => (
              <div
                key={org.id}
                className="card-academy flex flex-col justify-between p-4 transition-colors hover:border-[#6B5512]"
              >
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#F2C149]">
                  {org.shortMark}
                </div>
                <div className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#9A9A9A]">
                  {org.context}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[11px] text-[#9A9A9A]">
            Listing reflects documented training cohorts, External Committee mandates, and speaking platforms; it does not imply ongoing institutional endorsement.
          </p>
        </div>
      </section>

      {/* 03 — ABOUT PAVITHRA */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="card-academy-featured mx-auto max-w-md p-2.5 lg:max-w-none">
              <ClipReveal direction="left">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] bg-[#141414]">
                  <Image
                    src="/images/portraits/pavithra-accrescent-banner.jpg"
                    alt="Pavithra P representing Accrescent Managed Services Private Limited"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
              </ClipReveal>
            </div>
          </div>

          <Reveal y={14} className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Pavithra P"
              title="Expertise With Purpose."
              highlight="Leadership With Integrity."
              description="Where statutory rigour meets human understanding—bridging boardroom accountability, workplace safety governance, and leadership development across India."
            />

            <p className="mt-5 text-sm leading-relaxed text-[#C9C9C9] sm:text-base">
              {profile.shortBio}
            </p>

            <div className="mt-8 grid gap-x-8 gap-y-4 border-y border-white/10 py-6 sm:grid-cols-2">
              {[
                { role: "Company Secretary (ACS)", org: "ICSI & Corporate Practice" },
                { role: "Bachelor of Laws (LLB)", org: "University of Mysore" },
                { role: "Independent Director", org: "Listed & Unlisted Board Governance" },
                { role: "Govt. Certified POSH Trainer", org: "MSME-CFTI, Chennai" },
                { role: "NLP Master Practitioner", org: "Certified by Dr. Mangesh Dash" },
                { role: "Founder Director", org: "Accrescent Managed Services" },
              ].map((cred) => (
                <div key={cred.role} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC107]"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {cred.role}
                    </div>
                    <div className="text-xs text-[#9A9A9A]">{cred.org}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
              >
                <span>Read Full Biography</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/appointments"
                className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
              >
                Appointments &amp; Directorships
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — AREAS OF EXPERTISE */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Areas of Expertise"
            title="Three Practice Verticals."
            highlight="One Standard."
            description="Integrated legal, compliance, and behavioural advisory tailored for boards, HR leadership, and enterprise teams."
          />

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {EXPERTISE_CARDS.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <Reveal key={item.slug} delay={idx * 0.06} y={14}>
                  <div className="card-academy-featured group flex h-full flex-col justify-between p-7 transition-all duration-200 hover:border-[#F2C149]/80">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-2xl font-bold italic text-[#F2C149]">
                            {item.number}
                          </span>
                          <span className="badge-champagne px-2.5 py-0.5 text-[10px] tracking-[0.14em]">
                            {item.badge}
                          </span>
                        </div>
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#6B5512] bg-[#1F1F1F] text-[#F2C149] transition-colors group-hover:bg-[#F2C149]/15 group-hover:text-[#FFCF00]">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-bold text-[#F2C149] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C9C9C9]">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#DCDCDC]">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC107]"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-2">
                      <Link
                        href={`/expertise/${item.slug}`}
                        className="link-editorial inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] hover:text-[#FFCF00]"
                      >
                        {item.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 — PROFESSIONAL IMPACT */}
      <section
        id="impact"
        className="scroll-mt-20 border-b border-white/10 bg-[#080808] py-16 text-white md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Reported Professional Footprint"
            title="Impact Measured in"
            highlight="Trust & Readiness"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, idx) => (
              <Reveal key={stat.id} delay={idx * 0.06} y={14}>
                <div className="card-academy flex h-full flex-col justify-between p-7">
                  <div>
                    <div className="font-serif text-4xl font-bold italic tracking-tight text-[#FFCF00] sm:text-5xl">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        displayText={stat.displayText}
                      />
                    </div>
                    <h3 className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#9A9A9A]">
                    {stat.sourceNote}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[11px] text-[#9A9A9A]">
            * Figures reflect previously reported engagements and the Rotary Mysore Midtown Newsletter feature (October 2025).
          </p>
        </div>
      </section>

      {/* 06 — FEATURED CORPORATE ENGAGEMENTS */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Portfolio"
              title="Featured Corporate"
              highlight="Engagements"
              description="Documented POSH training cohorts, ICC skill-building workshops, External Committee mandates, and executive programmes."
            />
            <Link
              href="/portfolio"
              className="btn-academy-primary shrink-0 py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>Explore All 18 Engagements</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {leadEngagement && (
            <div className="mt-12">
              <ClipReveal direction="up">
                <Link
                  href={`/portfolio/${leadEngagement.slug}`}
                  className="card-academy-featured group grid items-center overflow-hidden p-3 transition-all duration-200 hover:border-[#F2C149]/80 lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#080808] lg:col-span-7 lg:aspect-[16/11]">
                    <Image
                      src={leadEngagement.featuredImage}
                      alt={`${leadEngagement.organisation} — ${leadEngagement.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="badge-champagne absolute left-4 top-4 px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                      {leadEngagement.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                      {leadEngagement.organisation}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-white transition-colors group-hover:text-[#FFCF00] sm:text-3xl">
                      {leadEngagement.title}
                    </h3>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#C9C9C9]">
                      {leadEngagement.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                      View Engagement Dossier
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </ClipReveal>
            </div>
          )}

          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {secondaryEngagements.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} y={14}>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="card-academy group flex h-full flex-col justify-between overflow-hidden p-3 transition-all duration-200 hover:border-[#6B5512]"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#080808]">
                      <Image
                        src={item.featuredImage}
                        alt={`${item.organisation} — ${item.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                          item.isLowResImage
                            ? "object-contain bg-[#080808] p-3"
                            : "object-cover object-top"
                        }`}
                      />
                      <span className="badge-champagne absolute left-3 top-3 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                        {item.category}
                      </span>
                    </div>

                    <div className="px-3 pt-5 pb-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                        {item.organisation}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FFCF00]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#9A9A9A]">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    <span className="inline-flex w-full items-center justify-between border-t border-white/10 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                      <span>Explore Mandate</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — POSH & WORKPLACE DIGNITY */}
      <InteractivePoshPillars />

      {/* Culture Transformation Pathway */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Cultural Progression"
            title="From Awareness to"
            highlight="Transformation"
            description="Select any stage to see how organisations progress from statutory compliance to enduring workplace trust."
          />
          <CultureJourney />
        </div>
      </section>

      {/* Editorial Statement Interlude */}
      <EditorialQuoteSection
        quote="Stronger organisations begin with safer workplaces—where dignity at work is non-negotiable."
        kicker="Creating Cultures of Trust and Accountability"
      />

      {/* 08 — SPEAKING & LEADERSHIP */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Keynotes · Panels · Conventions"
              title="Speaking & Leadership"
              highlight="Platforms"
              description="Addressing national conventions, investment summits, and institutional forums on governance, workplace safety, and human resilience."
            />
            <Link
              href="/contact?type=Invite%20as%20a%20Speaker"
              className="btn-academy-outline shrink-0 px-6 py-3 text-xs uppercase tracking-[0.08em]"
            >
              Invite as Speaker
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {featuredSpeaking.map((evt, idx) => (
              <Reveal key={evt.id} delay={idx * 0.06} y={14}>
                <article className="card-academy group flex h-full flex-col justify-between overflow-hidden p-3 transition-all duration-200 hover:border-[#6B5512]">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#080808]">
                      <Image
                        src={evt.image}
                        alt={evt.eventName}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-3 pt-5 pb-3">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2C149]">
                        <span className="inline-flex items-center gap-1.5">
                          <Mic className="h-3.5 w-3.5" />
                          {evt.role}
                        </span>
                        {evt.dateNote && (
                          <span className="inline-flex items-center gap-1 text-[#9A9A9A]">
                            <Calendar className="h-3 w-3 text-[#F2C149]" />
                            {evt.dateNote}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 font-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                        {evt.eventName}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#9A9A9A]">
                        {evt.description}
                      </p>
                    </div>
                  </div>
                  {evt.location && (
                    <div className="mx-3 flex items-center gap-1.5 border-t border-white/10 py-3 text-xs text-[#9A9A9A]">
                      <MapPin className="h-3.5 w-3.5 text-[#F2C149]" />
                      {evt.location}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/speaking"
              className="link-editorial group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] hover:text-[#FFCF00]"
            >
              View Complete Speaking Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 09 & 10 — AWARDS, CLIENT ACKNOWLEDGEMENT & INSIGHTS */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* 09 — Awards & Recognition */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Recognition & Credentials"
                title="Awards & Verified"
                highlight="Credentials"
              />
              <div className="mt-8 space-y-4">
                {featuredAwards.map((aw, idx) => (
                  <Reveal key={aw.id} delay={idx * 0.05} y={10}>
                    <div className="card-academy flex gap-4 p-4 transition-colors hover:border-[#6B5512]">
                      {aw.image ? (
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
                          <Image
                            src={aw.image}
                            alt={aw.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#6B5512] bg-[#141414] text-[#F2C149]">
                          <Award className="h-6 w-6" />
                        </div>
                      )}
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                          {aw.category}
                        </span>
                        <h3 className="mt-1 font-serif text-lg font-bold text-white">
                          {aw.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9A9A9A]">{aw.issuer}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Link
                href="/awards"
                className="link-editorial group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] hover:text-[#FFCF00]"
              >
                View All Certificates &amp; Awards
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* 10 — Corporate Acknowledgement & Insights */}
            <div className="space-y-8 lg:col-span-6">
              {feedback.map((fb) => (
                <Reveal key={fb.id} y={10}>
                  <div className="card-academy-featured p-7 text-white">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                      <Quote className="h-4 w-4 text-[#FFCF00]" />
                      Public Corporate Acknowledgement
                    </div>
                    <p className="mt-3 font-serif text-lg font-normal leading-relaxed text-white sm:text-xl">
                      &ldquo;{fb.quote}&rdquo;
                    </p>
                    <p className="mt-4 text-xs font-medium text-[#C9C9C9]">
                      {fb.sourceName} — {fb.sourceRole}
                    </p>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={0.08} y={10}>
                <div className="card-academy p-7">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                      Insights &amp; Case Studies
                    </span>
                    <Link
                      href="/insights"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#F2C149]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#F2C149]" />
                      Knowledge Hub
                    </Link>
                  </div>
                  <ul className="mt-4 space-y-4">
                    {featuredInsights.map((ins) => (
                      <li
                        key={ins.id}
                        className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                      >
                        <Link
                          href={`/insights/${ins.slug}`}
                          className="group flex items-start justify-between gap-3"
                        >
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                              {ins.kind} · {ins.category}
                            </span>
                            <h3 className="mt-1 font-serif text-lg font-bold text-white transition-colors group-hover:text-[#FFCF00]">
                              {ins.title}
                            </h3>
                          </div>
                          <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#F2C149] transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 11 — PROFESSIONAL GALLERY */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Gallery & Media"
            title="Real Moments."
            highlight="Real Workplaces."
            description="Authentic photographs from corporate sessions, manufacturing units, national conventions, and institutional platforms."
          />
          <div className="mt-10">
            <HomeGalleryPreview photos={gallery} />
          </div>
        </div>
      </section>

      {/* 12 — CONSULTATION CTA */}
      <section className="bg-[#080808] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="card-academy-featured px-6 py-12 text-center sm:px-12 sm:py-16">
            <span className="badge-champagne px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
              NEXT STEP · CONSULTATION
            </span>
            <h2 className="type-h2 mt-5 font-serif font-normal text-white">
              Strengthen Governance. <em className="italic text-[#FFCF00]">Build Safer Workplaces.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#C9C9C9]">
              Connect to discuss POSH awareness programmes, Internal Committee workshops, External Member mandates, NLP leadership cohorts, or corporate governance advisory.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
              >
                <span>Book a Consultation</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/contact?type=Invite%20as%20a%20Speaker"
                className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
              >
                Invite as a Speaker
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
