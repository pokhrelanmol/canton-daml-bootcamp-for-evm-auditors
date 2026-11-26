"use client";

import { useState } from "react";
import { MinimalShell } from "@/components/MinimalShell";
import { RoadmapView } from "@/components/RoadmapView";
import { Day1SimpleLesson } from "@/components/day1/Day1SimpleLesson";
import { useCourseProgress } from "@/hooks/useCourseProgress";

export default function HomePage() {
  const [activeView, setActiveView] = useState<"roadmap" | "day1">("day1");
  const [stepIndex, setStepIndex] = useState(0);

  const {
    progress,
    markChunkComplete,
    resetProgress,
  } = useCourseProgress();

  const handleStartDay1 = () => {
    setActiveView("day1");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <MinimalShell
      activeView={activeView}
      onChangeView={setActiveView}
      stepIndex={stepIndex}
      onSelectStep={setStepIndex}
      completedSteps={progress.completedChunks}
      onResetProgress={resetProgress}
    >
      {activeView === "roadmap" ? (
        <RoadmapView
          completedSteps={progress.completedChunks}
          onStartDay1={handleStartDay1}
        />
      ) : (
        <Day1SimpleLesson
          stepIndex={stepIndex}
          onSelectStep={setStepIndex}
          onMarkStepDone={markChunkComplete}
        />
      )}
    </MinimalShell>
  );
}
