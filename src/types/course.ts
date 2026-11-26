export interface VideoResource {
  id: string;
  youtubeId: string;
  title: string;
  channel: "Digital Asset" | "Canton Network";
  duration: string;
  summary: string;
  whenToWatch: string;
  topics: string[];
}

export interface LessonChunk {
  id: string;
  index: number;
  slug: string;
  title: string;
  subtitle: string;
  durationMin: number;
  kind: "concept" | "simulator" | "interactive" | "quiz" | "reference";
  evmHook: string;
}

export interface CourseDayMeta {
  day: number;
  slug: string;
  title: string;
  shortTitle: string;
  duration: string;
  sourceFile: string;
  status: "available" | "coming-soon";
  evmBridge: string;
  summary: string;
  chunksCount: number;
}

export interface VerificationNote {
  topic: string;
  bootcampClaim: string;
  officialDocCheck: string;
  status: "verified" | "nuanced";
  sourceLabel: string;
  sourceUrl: string;
}
