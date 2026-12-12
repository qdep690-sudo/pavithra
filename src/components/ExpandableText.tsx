"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function ExpandableText({
  preview,
  details,
  labelMore = "Read More",
  labelLess = "Show Less",
}: {
  preview: string;
  details: string[];
  labelMore?: string;
  labelLess?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <p className="text-base leading-relaxed text-[#DCDCDC]">{preview}</p>
      {expanded && (
        <div className="mt-5 space-y-4 border-l-2 border-[#F2C149] pl-5 text-sm leading-relaxed text-[#C9C9C9]">
          {details.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      )}
      {details.length > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C149] transition-colors hover:text-[#FFCF00]"
        >
          <span>{expanded ? labelLess : labelMore}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
