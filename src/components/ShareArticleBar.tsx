"use client";

import { LinkedInIcon } from "@/components/BrandIcons";
import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

export function ShareArticleBar({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-3 border-y border-white/10 py-4">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#9A9A9A]">
        <Share2 className="h-3.5 w-3.5 text-[#F2C149]" />
        Share:
      </span>
      <a
        href={linkedinShare}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${title} on LinkedIn`}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#F4F4F4] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
      >
        <LinkedInIcon className="h-3.5 w-3.5 text-[#F2C149]" />
        LinkedIn
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#F4F4F4] transition-colors hover:border-[#F2C149] hover:text-[#F2C149]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#F2C149]" />
            Link Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#F2C149]" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
