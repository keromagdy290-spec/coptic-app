export interface DictHeadword {
  /** Dialect siglum as used by the KELLIA lexicon (S, B, A, Ak, F, L, M, P, V, W). */
  d: string;
  w: string;
}

export interface DictEntry {
  id: string;
  h: DictHeadword[];
  g: string[];
  p?: string;
}

export const dialectLabelsArabic: Record<string, string> = {
  S: "صعيدي",
  B: "بحيري",
  A: "أخميمي",
  Ak: "أخميمي",
  F: "فيومي",
  L: "ليكوبوليتاني",
  M: "ميزوكيمي",
  P: "بحيري مبكر",
  V: "فيومي (متغيّر)",
  W: "لهجة أخرى",
  "?": "غير محدد",
};
