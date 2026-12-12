import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { getAppointments } from "@/lib/cms";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight, Building, CheckCircle2, Clock, Shield } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Professional Appointments | External POSH Committee & Directorships",
  description:
    "Documented External POSH Committee appointments at Infosys Mysuru and Kalyani Group entities, alongside Independent Directorships and professional associations.",
  alternates: { canonical: "/appointments" },
};

const STATUS_BADGE: Record<string, { label: string; style: string }> = {
  "reported-active": {
    label: "Reported Active",
    style: "badge-champagne",
  },
  past: {
    label: "Previously Held",
    style: "rounded-lg border border-white/15 bg-[#1F1F1F] text-[#9A9A9A]",
  },
  "status-unconfirmed": {
    label: "Documented Association",
    style: "rounded-lg border border-[#6B5512] bg-[#1F1F1F] text-[#F2C149]",
  },
};

export default async function AppointmentsPage() {
  const appointments = await getAppointments();
  const poshAppointments = appointments.filter(
    (a) => a.category === "External POSH Committee"
  );
  const boardAndAssociations = appointments.filter(
    (a) => a.category !== "External POSH Committee"
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Professional Appointments", path: "/appointments" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="appointments-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Statutory & Governance Roles"
        title="Professional Appointments & Institutional Associations"
        description="Documented External Member appointments on Internal Complaints Committees (POSH Act, 2013), Independent Directorships, Company Secretary leadership, and ecosystem mentoring roles—with clear distinction between reported current roles and past mandates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Professional Appointments" },
        ]}
      />

      {/* External POSH Committee Appointments */}
      <section className="border-b border-white/10 bg-[#12131A] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Section 4(2)(c) · POSH Act, 2013"
            title="External Member,"
            highlight="POSH Committees"
            description="Serving as an independent External Member requires legal acumen, impartiality, and statutory sensitivity."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {poshAppointments.map((app) => {
              const badge = STATUS_BADGE[app.status];
              return (
                <article
                  key={app.id}
                  className="card-academy-featured flex flex-col justify-between p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149]">
                        <Shield className="h-4 w-4 text-[#FFCF00]" />
                        {app.role}
                      </span>
                      <span
                        className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${badge.style}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="mt-5 flex items-start gap-5">
                      {app.image && (
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#080808]">
                          <Image
                            src={app.image}
                            alt={app.organisation}
                            fill
                            sizes="96px"
                            className={
                              app.isLowResImage
                                ? "object-contain p-2"
                                : "object-cover object-top"
                            }
                          />
                        </div>
                      )}
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-white">
                          {app.organisation}
                        </h2>
                        {app.location && (
                          <p className="mt-1 text-xs font-medium text-[#9A9A9A]">
                            {app.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#C9C9C9]">
                      {app.summary}
                    </p>

                    {app.entities && app.entities.length > 0 && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                          Covered Group Entities
                        </p>
                        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {app.entities.map((ent) => (
                            <li
                              key={ent}
                              className="flex items-center gap-2 text-sm font-medium text-white"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F2C149]" />
                              {ent}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {app.periodNote && (
                    <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-3.5 text-xs text-[#9A9A9A]">
                      <Clock className="h-3.5 w-3.5 text-[#F2C149]" />
                      {app.periodNote}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Board, Governance & Institutional Associations */}
      <section className="border-b border-white/10 bg-[#080808] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Boardroom & Ecosystem Roles"
            title="Directorships, Governance Leadership &"
            highlight="Advisory"
            description="Distinguishing current documented mandates from previously held corporate roles."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {boardAndAssociations.map((app) => {
              const badge = STATUS_BADGE[app.status];
              return (
                <article
                  key={app.id}
                  className="card-academy flex flex-col justify-between p-6"
                >
                  <div>
                    <span
                      className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${badge.style}`}
                    >
                      {badge.label}
                    </span>

                    <h3 className="mt-4 font-serif text-xl font-bold text-white">
                      {app.organisation}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F2C149]">
                      <Building className="h-3.5 w-3.5" />
                      {app.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#9A9A9A]">
                      {app.summary}
                    </p>
                  </div>

                  {app.periodNote && (
                    <p className="mt-5 border-t border-white/10 pt-3 text-xs text-[#9A9A9A]">
                      {app.periodNote}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* External IC Inquiry CTA */}
      <section className="bg-[#12131A] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="card-academy-featured flex flex-col items-start justify-between gap-6 p-8 lg:flex-row lg:items-center">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Statutory Committee Mandate
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                Looking for an External IC Member or ICC Capability Workshop?
              </h2>
            </div>
            <Link
              href="/contact?type=External%20IC%20Member%20Enquiry"
              className="btn-academy-primary shrink-0 py-2.5 pl-6 pr-2.5 text-xs uppercase tracking-[0.08em]"
            >
              <span>Submit External IC Enquiry</span>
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
