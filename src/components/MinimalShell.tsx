"use client";

import { useState } from "react";
import { Menu, X, FileText, Check, Lock, RotateCcw } from "lucide-react";
import { DAY1_STEPS } from "@/data/day1Simple";
import { COURSE_ROADMAP } from "@/data/roadmap";
import { AuditorCheatSheetModal } from "./AuditorCheatSheetModal";

interface MinimalShellProps {
  activeView: "roadmap" | "day1";
  onChangeView: (view: "roadmap" | "day1") => void;
  stepIndex: number;
  onSelectStep: (idx: number) => void;
  completedSteps: string[];
  onResetProgress: () => void;
  children: React.ReactNode;
}

export function MinimalShell({
  activeView,
  onChangeView,
  stepIndex,
  onSelectStep,
  completedSteps,
  onResetProgress,
  children,
}: MinimalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  const progressPct = Math.round(((stepIndex + 1) / DAY1_STEPS.length) * 100);

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900">
      {/* Ultra-clean sticky top bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Contents Drawer trigger + Title */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
              aria-label="Open course contents"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Contents</span>
            </button>
            <span className="h-4 w-px bg-neutral-200 hidden sm:block" />
            <button
              type="button"
              onClick={() => onChangeView("day1")}
              className="text-sm font-semibold tracking-tight text-neutral-900 cursor-pointer"
            >
              Canton for EVM Auditors
            </button>
          </div>

          {/* Center: Minimal Step Progress (only in lesson view) */}
          {activeView === "day1" && (
            <div className="hidden md:flex items-center gap-2.5 flex-1 max-w-xs">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full rounded-full bg-neutral-900 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums text-neutral-500">
                {stepIndex + 1} / {DAY1_STEPS.length}
              </span>
            </div>
          )}

          {/* Right: Cheat Sheet + Roadmap */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCheatSheetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-neutral-500" />
              Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => onChangeView(activeView === "roadmap" ? "day1" : "roadmap")}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
            >
              {activeView === "roadmap" ? "Back to Day 1" : "All Days"}
            </button>
          </div>
        </div>
      </header>

      {/* Main centered reading column */}
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>

      {/* Slide-over Contents Drawer (only visible when opened!) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex h-full w-80 max-w-[85vw] flex-col border-r border-neutral-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Day 1: Essentials
                </p>
                <p className="text-sm font-bold text-neutral-900">Five-part mental model</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800 cursor-pointer"
                aria-label="Close contents"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
              <nav className="space-y-1">
                {DAY1_STEPS.map((s, idx) => {
                  const isCurrent = activeView === "day1" && idx === stepIndex;
                  const isDone = completedSteps.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onChangeView("day1");
                        onSelectStep(idx);
                        setDrawerOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-neutral-900 font-medium text-white"
                          : "text-neutral-700 hover:bg-neutral-100"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                          isCurrent
                            ? "bg-white/20 text-white"
                            : isDone
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {isDone && !isCurrent ? <Check className="h-3 w-3" /> : s.number}
                      </span>
                      <span className="flex-1 truncate">{s.shortTitle}</span>
                      <span
                        className={`text-[11px] ${
                          isCurrent ? "text-neutral-300" : "text-neutral-400"
                        }`}
                      >
                        {s.minutes}m
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="border-t border-neutral-100 pt-4">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Upcoming Days
                </p>
                <div className="mt-2 space-y-1">
                  {COURSE_ROADMAP.filter((d) => d.day > 1).map((day) => (
                    <button
                      key={day.slug}
                      type="button"
                      onClick={() => {
                        onChangeView("roadmap");
                        setDrawerOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs text-neutral-400 hover:bg-neutral-50 hover:text-neutral-600 cursor-pointer"
                    >
                      <Lock className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        Day {day.day}: {day.shortTitle}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 px-5 py-3 text-xs text-neutral-400">
              <a
                href="https://github.com/gdroz3r/Canton-daml-auditor-bootcamp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-700"
              >
                gdroz3r Bootcamp ↗
              </a>
              {completedSteps.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setDrawerOpen(false);
                  }}
                  className="inline-flex items-center gap-1 hover:text-neutral-700 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              )}
            </div>
          </div>

          <div
            className="flex-1 bg-neutral-950/25 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      <AuditorCheatSheetModal open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
    </div>
  );
}
