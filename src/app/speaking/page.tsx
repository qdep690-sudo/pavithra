import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { getSpeakingEvents } from "@/lib/cms";
import { buildBreadcrumbJsonLd, buildEventJsonLd } from "@/lib/seo";
import { ArrowRight, Calendar, FileDown, MapPin, Mic, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Speaking & Events | Keynote Speaker & Panel Moderator",
  description:
    "Speaker portfolio of Pavithra P: Panel Moderator at Global Startup Summit 2024, Chief Guest at Official Liquidator's Office Women's Day Celebration, ICSI 49th National Convention, and Global Startups Club Charter Member.",
  alternates: { canonical: "/speaking" },
};

const SPEAKING_TOPICS = [
  {
    title: "Workplace Dignity, POSH Compliance & Ethical Leadership",
    summary:
      "Moving organisations from statutory checkbox compliance to psychologically safe, respectful work cultures.",
  },
  {
    title: "NLP & Cognitive Resilience for High-Responsibility Leaders",
    summary:
      "Harnessing Neuro-Linguistic Programming, Negativity Bias awareness, and Metapsychology Hacks to navigate stress and lead with clarity.",
  },
  {
    title: "Governance From Incorporation to IPO: What Investors Expect",
    summary:
      "Boardroom accountability, Companies Act fundamentals, and equity vs. debt readiness for ambitious founders and SMEs.",
  },
  {
    title: "Life Begins After 40: Turning Midlife Transitions Into Leadership Renewal",
    summary:
      "Reframing midlife challenges as deliberate experiences of wisdom, courage, and professional reinvention.",
  },
];

export default async function SpeakingPage() {
  const events = await getSpeakingEvents();
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Speaking & Events", path: "/speaking" },
  ]);

  const eventSchemas = events.map((e) => buildEventJsonLd(e));

  return (
    <div className="bg-[#12131A]">
      <Script
        id="speaking-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Script
        id="speaking-events-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchemas) }}
      />

      <PageHeader
        eyebrow="Keynotes · Panels · Conventions"
        title="Speaking & Leadership Platforms"
        description="Combining legal precision with human storytelling across national conventions, startup summits, and institutional commemorations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Speaking" }]}
        actions={
          <>
            <Link
              href="/contact?type=Invite%20as%20a%20Speaker"
              className="btn-academy-primary py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>Invite as Speaker</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              href="/profile-sheet"
              className="btn-academy-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
            >
              <FileDown className="h-4 w-4" />
              Speaker Profile Sheet
            </Link>
          </>
        }
        aside={
          <div className="card-academy-featured p-2.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#080808]">
              <Image
                src="/images/speaking/icsi-49th-national-convention-podium.jpg"
                alt="Pavithra P speaking at the ICSI 49th National Convention of Company Secretaries"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        }
      />

      {/* Signature Speaking Topics */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Keynote & Panel Themes"
            title="Signature Speaking"
            highlight="Topics"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SPEAKING_TOPICS.map((topic, idx) => (
              <div
                key={topic.title}
                className="card-academy-featured p-7"
              >
                <span className="badge-champagne px-2.5 py-0.5 text-[10px] tracking-[0.14em]">
                  TOPIC 0{idx + 1}
                </span>
                <h2 className="mt-3 font-serif text-2xl font-bold text-white">
                  {topic.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C9C9C9]">
                  {topic.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="border-b border-white/10 bg-[#080808] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Calendar"
            title="Upcoming Speaking"
            highlight="Engagements"
          />
          {upcoming.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {upcoming.map((evt) => (
                <article
                  key={evt.id}
                  className="card-academy p-6"
                >
                  <span className="badge-champagne px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]">
                    Upcoming · {evt.dateNote ?? "Date TBA"}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-white">
                    {evt.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9A9A9A]">{evt.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="card-academy-featured mt-8 flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-xl font-bold text-white">
                  Accepting Speaking &amp; Panel Invitations
                </p>
                <p className="mt-1 text-sm text-[#C9C9C9]">
                  New public summit dates are published here as confirmed. Reach out to invite Pavithra P to your upcoming conference, corporate townhall, or academic conclave.
                </p>
              </div>
              <Link
                href="/contact?type=Invite%20as%20a%20Speaker"
                className="btn-academy-primary shrink-0 py-2.5 pl-5 pr-2.5 text-xs uppercase tracking-[0.08em]"
              >
                <span>Submit Event Enquiry</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Past Featured Engagements */}
      <section className="bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Documented Appearances"
            title="Past Summits, Conventions &"
            highlight="Chief Guest Addresses"
          />

          <div className="mt-12 space-y-8">
            {past.map((evt) => (
              <article
                key={evt.id}
                className="card-academy grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#080808]">
                    <Image
                      src={evt.image}
                      alt={evt.eventName}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mic className="h-3.5 w-3.5" />
                      {evt.role}
                    </span>
                    {evt.dateNote && (
                      <span className="inline-flex items-center gap-1 text-[#9A9A9A]">
                        <Calendar className="h-3.5 w-3.5 text-[#F2C149]" />
                        {evt.dateNote}
                      </span>
                    )}
                    {evt.location && (
                      <span className="inline-flex items-center gap-1 text-[#9A9A9A]">
                        <MapPin className="h-3.5 w-3.5 text-[#F2C149]" />
                        {evt.location}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                    {evt.eventName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#F2C149]">
                    {evt.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#C9C9C9]">
                    {evt.description}
                  </p>

                  {evt.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#9A9A9A]">
                      {evt.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2C149]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
