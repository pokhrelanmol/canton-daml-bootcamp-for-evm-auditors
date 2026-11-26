"use client";

import { ArrowRight, Lock } from "lucide-react";
import { COURSE_ROADMAP } from "@/data/roadmap";
import { DAY1_STEPS } from "@/data/day1Simple";

interface RoadmapViewProps {
  completedSteps: string[];
  onStartDay1: () => void;
}

export function RoadmapView({ completedSteps, onStartDay1 }: RoadmapViewProps) {
  const completedDay1Steps = DAY1_STEPS.filter((step) =>
    completedSteps.includes(step.id)
  ).length;

  return (
    <div className="space-y-10 pb-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          7-Day Course
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Canton &amp; Daml for EVM Auditors
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Adapted from{" "}
          <a
            href="https://github.com/gdroz3r/Canton-daml-auditor-bootcamp"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
          >
            gdroz3r/Canton-daml-auditor-bootcamp
          </a>
          . Built for Solidity auditors who want to learn Canton architecture and Daml security in
          short daily sessions.
        </p>
      </div>

      <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        {COURSE_ROADMAP.map((day) => {
          const live = day.status === "available";
          return (
            <div
              key={day.slug}
              className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                live ? "bg-white" : "bg-neutral-50/50 opacity-70"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-neutral-900">Day {day.day}</span>
                  <span className="text-neutral-300">·</span>
                  <span className="text-neutral-500">{day.duration}</span>
                  {live && (
                    <>
                      <span className="text-neutral-300">·</span>
                      <span className="font-medium text-emerald-700">
                        {completedDay1Steps}/{DAY1_STEPS.length} steps done
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-base font-semibold text-neutral-900">{day.title}</h2>
                <p className="text-xs text-neutral-500">{day.evmBridge}</p>
              </div>

              {live ? (
                <button
                  type="button"
                  onClick={onStartDay1}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  Open Day 1
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-neutral-400">
                  <Lock className="h-3.5 w-3.5" /> Coming soon
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
