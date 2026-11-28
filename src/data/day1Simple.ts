export interface Day1StepMeta {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  minutes: number;
}

export const DAY1_STEPS: Day1StepMeta[] = [
  { id: "why-canton", number: 1, title: "Why Canton Exists", shortTitle: "Why Canton", minutes: 3 },
  { id: "core-cast", number: 2, title: "Who Does What in a Canton Trade?", shortTitle: "Canton Components", minutes: 5 },
  { id: "transaction-story", number: 3, title: "Follow One Transaction", shortTitle: "One Transaction", minutes: 8 },
  { id: "visibility", number: 4, title: "Who Can See What?", shortTitle: "Who Sees What", minutes: 8 },
  { id: "auditor-takeaways", number: 5, title: "Think Like a Canton Auditor", shortTitle: "Auditor Takeaways", minutes: 5 },
];
