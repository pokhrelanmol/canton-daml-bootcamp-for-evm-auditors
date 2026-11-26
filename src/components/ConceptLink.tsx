import type { ReactNode } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import {
  CANTON_CONCEPTS,
  CantonConceptId,
} from "@/data/cantonConcepts";

export function ConceptLink({
  concept,
  children,
}: {
  concept: CantonConceptId;
  children?: ReactNode;
}) {
  const item = CANTON_CONCEPTS[concept];

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      title={`${item.label}: ${item.plainEnglish}`}
      className="inline-flex items-baseline gap-1 font-semibold text-sky-800 underline decoration-sky-300 underline-offset-2 hover:decoration-sky-700"
    >
      <span>{children ?? item.label}</span>
      <ExternalLink className="relative top-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="sr-only">Open official Canton documentation</span>
    </a>
  );
}

export function ConceptPrimer({ concepts }: { concepts: CantonConceptId[] }) {
  return (
    <section className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-sky-950">
        <BookOpen className="h-4 w-4" aria-hidden="true" />
        New words in this lesson
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {concepts.map((concept) => {
          const item = CANTON_CONCEPTS[concept];
          return (
            <div key={concept} className="space-y-1">
              <ConceptLink concept={concept} />
              <p className="text-sm leading-relaxed text-sky-950/75">
                {item.plainEnglish}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
