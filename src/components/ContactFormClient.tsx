"use client";

import { PROFILE_SETTINGS } from "@/data/portfolio-data";
import { Check, Copy, Mail, MessageCircle, ShieldAlert } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const ENQUIRY_TYPES = [
  "Book POSH Training",
  "External IC Member Enquiry",
  "Corporate Training",
  "Governance & Compliance Enquiry",
  "Invite as a Speaker",
  "General Enquiry",
] as const;

const TRAINING_MODES = [
  "In-Person (On-Site)",
  "Live Online Session",
  "Hybrid / LMS Module",
  "Advisory / Not Applicable",
] as const;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") ?? "";

  const [fullName, setFullName] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>(
    ENQUIRY_TYPES.includes(initialType as never)
      ? initialType
      : "Book POSH Training"
  );
  const [preferredMode, setPreferredMode] = useState<string>(TRAINING_MODES[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [launchedChannel, setLaunchedChannel] = useState<
    "whatsapp" | "email" | null
  >(null);
  const [copied, setCopied] = useState(false);

  const buildFormattedMessage = () => {
    const lines = [
      `Hello Pavithra P,`,
      ``,
      `I would like to connect regarding: ${enquiryType}`,
      ``,
      `--- Enquiry Details ---`,
      `Full Name: ${fullName.trim()}`,
      `Organisation: ${organisationName.trim()}`,
      `Designation: ${designation.trim() || "Not specified"}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred Mode: ${preferredMode}`,
      ``,
      `--- Requirements / Message ---`,
      message.trim(),
    ];
    return lines.join("\n");
  };

  const validateFields = () => {
    if (
      !fullName.trim() ||
      !organisationName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      setError(
        "Please complete all required fields (Name, Organisation, Email, Phone, and Message) before opening WhatsApp or your email app."
      );
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSendWhatsApp = () => {
    if (!validateFields()) return;
    const text = buildFormattedMessage();
    const waUrl = `${PROFILE_SETTINGS.whatsappUrl}?text=${encodeURIComponent(
      text
    )}`;
    setLaunchedChannel("whatsapp");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleSendEmail = () => {
    if (!validateFields()) return;
    const subject = `[Enquiry] ${enquiryType} — ${organisationName.trim()}`;
    const body = buildFormattedMessage();
    const mailtoUrl = `mailto:${PROFILE_SETTINGS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setLaunchedChannel("email");
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    if (!validateFields()) return;
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Could not copy automatically. Please use WhatsApp or Email directly.");
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSendWhatsApp();
      }}
      noValidate
      className="card-academy p-6 sm:p-10"
    >
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#6B5512] bg-[#1F1F1F] p-4 text-xs leading-relaxed text-[#DCDCDC]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C149]" />
        <p>
          <strong className="font-semibold text-[#F2C149]">
            Important Confidentiality Notice:
          </strong>{" "}
          This consultation composer is strictly for training, advisory, External IC appointment, and speaking enquiries. It is <strong>not</strong> an official POSH complaint reporting portal. Please do <strong>not</strong> share confidential workplace complaint details, identities of parties, or inquiry evidence here.
        </p>
      </div>

      <div className="mb-6 border-b border-white/10 pb-5">
        <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
          Compose Consultation Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#9A9A9A]">
          Fill in your details below and choose WhatsApp or your email application to send a preformatted enquiry directly to Pavithra P.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Full Name *
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Organisation Name *
          </label>
          <input
            id="contact-org"
            type="text"
            required
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
            placeholder="Company / Institution"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-designation"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Designation
          </label>
          <input
            id="contact-designation"
            type="text"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Head of HR, Director, Founder"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-enquiry-type"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Type of Enquiry *
          </label>
          <select
            id="contact-enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-[#F2C149] focus:outline-none"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-mode"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Preferred Training / Consultation Mode
          </label>
          <select
            id="contact-mode"
            value={preferredMode}
            onChange={(e) => setPreferredMode(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-[#F2C149] focus:outline-none"
          >
            {TRAINING_MODES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C149]"
          >
            Message / Programme Requirements *
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share tentative dates, location, participant group size, or speaking / advisory scope (do not include confidential complaint details)."
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9A9A9A]/70 focus:border-[#F2C149] focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-[#F2C149] bg-[#1F1F1F] p-3.5 text-sm font-medium text-[#FFCF00]">
          {error}
        </div>
      )}

      {launchedChannel && !error && (
        <div className="mt-5 rounded-xl border border-[#6B5512] bg-[#1F1F1F] p-4 text-xs leading-relaxed text-[#DCDCDC]">
          {launchedChannel === "whatsapp" ? (
            <p>
              <strong className="text-[#F2C149]">WhatsApp opened:</strong> Review and send your prefilled message to{" "}
              <strong className="text-white">{PROFILE_SETTINGS.phone}</strong> in WhatsApp. If a popup was blocked, use{" "}
              <strong>Copy Formatted Message</strong> or send directly via{" "}
              <a
                href={`${PROFILE_SETTINGS.whatsappUrl}?text=${encodeURIComponent(
                  buildFormattedMessage()
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F2C149] underline"
              >
                this WhatsApp link
              </a>
              .
            </p>
          ) : (
            <p>
              <strong className="text-[#F2C149]">Email client opened:</strong> Please complete sending the prefilled draft to{" "}
              <strong className="text-white">{PROFILE_SETTINGS.email}</strong> in your email application, or use{" "}
              <strong>Copy Formatted Message</strong> if your browser does not have a default mail handler configured.
            </p>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSendWhatsApp}
          className="btn-academy-primary px-6 py-3.5 text-xs uppercase tracking-[0.1em]"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </button>

        <button
          type="button"
          onClick={handleSendEmail}
          className="btn-academy-outline px-6 py-3.5 text-xs uppercase tracking-[0.1em]"
        >
          <Mail className="h-4 w-4" />
          Send via Email App
        </button>

        <button
          type="button"
          onClick={handleCopyMessage}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1F1F1F] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#DCDCDC] transition-colors hover:border-[#F2C149] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#F2C149]" />
              Copied Message
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[#F2C149]" />
              Copy Formatted Message
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function ContactFormClient() {
  return (
    <Suspense
      fallback={
        <div className="card-academy p-8 text-sm text-[#9A9A9A]">
          Loading consultation composer...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
