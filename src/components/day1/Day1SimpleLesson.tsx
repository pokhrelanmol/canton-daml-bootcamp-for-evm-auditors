"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { DAY1_STEPS } from "@/data/day1Simple";
import {
  Step1WhyCantonEssential,
  Step2CoreCast,
  Step3TransactionStory,
  Step4Visibility,
  Step5AuditorTakeaways,
} from "./Day1Essentials";

interface Day1SimpleLessonProps {
  stepIndex: number;
  onSelectStep: (idx: number) => void;
  onMarkStepDone: (stepId: string) => void;
}

export function Day1SimpleLesson({
  stepIndex,
  onSelectStep,
  onMarkStepDone,
}: Day1SimpleLessonProps) {
  const step = DAY1_STEPS[stepIndex] ?? DAY1_STEPS[0];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === DAY1_STEPS.length - 1;

  const go = (nextIdx: number) => {
    onSelectStep(nextIdx);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Active Single-Focus Step */}
      <div>
        {step.id === "why-canton" && (
          <Step1WhyCantonEssential onSolved={() => onMarkStepDone("why-canton")} />
        )}
        {step.id === "core-cast" && (
          <Step2CoreCast onSolved={() => onMarkStepDone("core-cast")} />
        )}
        {step.id === "transaction-story" && (
          <Step3TransactionStory onSolved={() => onMarkStepDone("transaction-story")} />
        )}
        {step.id === "visibility" && (
          <Step4Visibility onSolved={() => onMarkStepDone("visibility")} />
        )}
        {step.id === "auditor-takeaways" && (
          <Step5AuditorTakeaways onSolved={() => onMarkStepDone("auditor-takeaways")} />
        )}
      </div>

      {/* Minimal Bottom Navigation */}
      <div className="flex items-center justify-between border-t border-neutral-200 pt-6">
        <button
          type="button"
          onClick={() => go(Math.max(0, stepIndex - 1))}
          disabled={isFirst}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>

        {!isLast ? (
          <button
            type="button"
            onClick={() => go(stepIndex + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-neutral-800 cursor-pointer"
          >
            Continue: {DAY1_STEPS[stepIndex + 1].shortTitle}
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => go(0)}
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 cursor-pointer"
          >
            Review from Step 1
          </button>
        )}
      </div>
      <p className="text-center text-sm text-neutral-500">
        Moving forward does not mark a lesson complete. Solve its checkpoint when you are ready.
      </p>
    </div>
  );
}
