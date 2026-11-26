"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

export interface QuizQuestion {
  id: string;
  question: string;
  context?: string;
  options: {
    id: string;
    label: string;
  }[];
  correctId: string;
  explanation: string;
  wrongHint?: string;
}

interface SectionQuizProps {
  heading?: string;
  questions: QuizQuestion[];
  onAllCorrect?: () => void;
}

export function SectionQuiz({
  heading = "Check your understanding",
  questions,
  onAllCorrect,
}: SectionQuizProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const solvedCount = questions.filter((q) => answers[q.id] === q.correctId).length;

  const pick = (qid: string, oid: string) => {
    const next = { ...answers, [qid]: oid };
    setAnswers(next);
    if (onAllCorrect && questions.every((q) => next[q.id] === q.correctId)) {
      onAllCorrect();
    }
  };

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          {heading}
        </p>
        <span className="text-xs font-medium text-neutral-500 tabular-nums">
          {solvedCount} / {questions.length} correct
        </span>
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctId;

          return (
            <div
              key={q.id}
              className={idx > 0 ? "border-t border-neutral-100 pt-6 space-y-3" : "space-y-3"}
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-neutral-400">
                  Question {idx + 1} of {questions.length}
                </p>
                {q.context && (
                  <p className="text-sm leading-relaxed text-neutral-600">{q.context}</p>
                )}
                <p className="text-sm font-semibold text-neutral-900 sm:text-base">
                  {q.question}
                </p>
              </div>

              <div className="space-y-2">
                {q.options.map((opt) => {
                  const chosen = picked === opt.id;
                  const correct = opt.id === q.correctId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => pick(q.id, opt.id)}
                      className={`w-full rounded-xl border p-3.5 text-left text-sm transition-all cursor-pointer ${
                        chosen
                          ? correct
                            ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                            : "border-rose-400 bg-rose-50 text-rose-950"
                          : "border-neutral-200 bg-neutral-50/50 text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium leading-snug">{opt.label}</span>
                        {chosen &&
                          (correct ? (
                            <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          ) : (
                            <X className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                          ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                    isRight
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-rose-200 bg-rose-50 text-rose-950"
                  }`}
                >
                  {isRight
                    ? q.explanation
                    : q.wrongHint ?? "Check the section above and try another option."}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
