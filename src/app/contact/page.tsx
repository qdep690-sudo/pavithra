import { LinkedInIcon } from "@/components/BrandIcons";
import { ContactFormClient } from "@/components/ContactFormClient";
import { PageHeader } from "@/components/PageHeader";
import { PROFILE_SETTINGS } from "@/data/portfolio-data";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation | Pavithra P",
  description:
    "Book POSH awareness training, Internal Committee (ICC) skill-building workshops, External IC Member enquiries, NLP corporate programmes, corporate governance advisory, or speaking invitations with Pavithra P.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact & Consultation", path: "/contact" },
  ]);

  return (
    <div className="bg-[#12131A]">
      <Script
        id="contact-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow="Advisory · Training · Speaking"
        title="Book a Consultation or Programme Enquiry"
        description="Start a conversation about workplace dignity, POSH statutory compliance, leadership development, corporate governance, or speaking engagements."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-4">
            <div className="card-academy-featured p-8 text-white">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
                Direct Channels
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                {PROFILE_SETTINGS.name}
              </h2>
              <p className="mt-1 text-xs text-[#C9C9C9]">
                Founder Director, {PROFILE_SETTINGS.companyName}
              </p>

              <ul className="mt-7 space-y-4 text-sm">
                <li>
                  <a
                    href={`tel:${PROFILE_SETTINGS.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-[#DCDCDC] transition-colors hover:text-[#F2C149]"
                  >
                    <Phone className="h-4 w-4 text-[#F2C149]" />
                    {PROFILE_SETTINGS.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE_SETTINGS.email}`}
                    className="flex items-center gap-3 text-[#DCDCDC] transition-colors hover:text-[#F2C149]"
                  >
                    <Mail className="h-4 w-4 text-[#F2C149]" />
                    {PROFILE_SETTINGS.email}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE_SETTINGS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#DCDCDC] transition-colors hover:text-[#F2C149]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F2C149]" />
                    WhatsApp Direct Message
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C149]" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE_SETTINGS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#DCDCDC] transition-colors hover:text-[#F2C149]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#F2C149]" />
                    LinkedIn Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C149]" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE_SETTINGS.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#DCDCDC] transition-colors hover:text-[#F2C149]"
                  >
                    <Globe className="h-4 w-4 text-[#F2C149]" />
                    acms.pro
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C149]" />
                  </a>
                </li>
              </ul>

              <div className="mt-7 border-t border-white/10 pt-5 text-xs text-[#9A9A9A]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#F2C149]" />
                  <span>{PROFILE_SETTINGS.location}</span>
                </div>
              </div>
            </div>

            <div className="card-academy p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                Enquiry Scopes Supported
              </h3>
              <ul className="mt-3.5 space-y-2 text-sm text-[#C9C9C9]">
                <li>• Book POSH Training (Employee &amp; Leadership)</li>
                <li>• External IC Member Enquiry</li>
                <li>• Corporate Training &amp; NLP Workshops</li>
                <li>• Governance, Secretarial &amp; Compliance Advisory</li>
                <li>• Invite as a Speaker / Panel Moderator</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
