export type Mcq = {
  /** Deterministic ID derived from subject + original question stem. */
  id?: string;
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
  topic?: string;
  difficulty?: "foundation" | "intermediate" | "advanced";
  sources?: { label: string; url: string }[];
  passage?: string;
  visual?: "shape-sequence" | "arrow-cycle" | "dot-matrix" | "mirror-arrow" | "corner-path" | "rotation-arrow" | "shape-matrix" | "cube-net" | "embedded-figure" | "dice-views" | "number-matrix";
};
