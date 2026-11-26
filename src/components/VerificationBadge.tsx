"use client";

import { useState } from "react";
import { ShieldCheck, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { VerificationNote } from "@/types/course";

interface VerificationBadgeProps {
  notes: VerificationNote[];
  title?: string;
}

export function VerificationBadge({
  notes,
  title = "Verified against official Canton 3.x docs",
}: VerificationBadgeProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-neutral-200 bg-neutral-50/70">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 font-medium">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          {title}
        </span>
        {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {expanded && (
        <div className="border-t border-neutral-200/80 px-4 py-3 space-y-3 bg-white rounded-b-xl">
          {notes.map((note) => (
            <div key={note.topic} className="space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-neutral-900">{note.topic}</span>
                <a
                  href={note.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-700 hover:underline"
                >
                  Docs <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="text-neutral-600 leading-relaxed">{note.officialDocCheck}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
