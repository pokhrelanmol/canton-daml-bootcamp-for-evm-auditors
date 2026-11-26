"use client";

import { useCallback, useEffect, useState } from "react";

export interface CourseProgressState {
  completedChunks: string[];
  matchedPairs: string[];
  solvedBossIds: string[];
  checklistIds: string[];
  xp: number;
}

const STORAGE_KEY = "canton_evm_auditor_course_v1";

const DEFAULT_STATE: CourseProgressState = {
  completedChunks: [],
  matchedPairs: [],
  solvedBossIds: [],
  checklistIds: [],
  xp: 0,
};

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
        setProgress({
          completedChunks: parsed.completedChunks ?? [],
          matchedPairs: parsed.matchedPairs ?? [],
          solvedBossIds: parsed.solvedBossIds ?? [],
          checklistIds: parsed.checklistIds ?? [],
          xp: parsed.xp ?? 0,
        });
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((next: CourseProgressState) => {
    setProgress(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const markChunkComplete = useCallback(
    (chunkId: string) => {
      setProgress((prev) => {
        if (prev.completedChunks.includes(chunkId)) return prev;
        const next: CourseProgressState = {
          ...prev,
          completedChunks: [...prev.completedChunks, chunkId],
          xp: prev.xp + 50,
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    []
  );

  const recordMatchedPair = useCallback((pairId: string) => {
    setProgress((prev) => {
      if (prev.matchedPairs.includes(pairId)) return prev;
      const next: CourseProgressState = {
        ...prev,
        matchedPairs: [...prev.matchedPairs, pairId],
        xp: prev.xp + 15,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const recordBossSolved = useCallback((bossId: string) => {
    setProgress((prev) => {
      if (prev.solvedBossIds.includes(bossId)) return prev;
      const next: CourseProgressState = {
        ...prev,
        solvedBossIds: [...prev.solvedBossIds, bossId],
        xp: prev.xp + 75,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checklistIds.includes(itemId);
      const next: CourseProgressState = {
        ...prev,
        checklistIds: exists
          ? prev.checklistIds.filter((id) => id !== itemId)
          : [...prev.checklistIds, itemId],
        xp: exists ? prev.xp : prev.xp + 10,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    persist(DEFAULT_STATE);
  }, [persist]);

  return {
    progress,
    hydrated,
    markChunkComplete,
    recordMatchedPair,
    recordBossSolved,
    toggleChecklistItem,
    resetProgress,
  };
}
