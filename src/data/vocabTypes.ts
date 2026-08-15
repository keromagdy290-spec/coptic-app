import type { Dialect } from "./types";

export type VocabCategory =
  | "greetings"
  | "numbers"
  | "pronouns"
  | "nouns"
  | "verbs"
  | "adjectives";

export interface VocabWord {
  id: string;
  category: VocabCategory;
  bohairic: string;
  sahidic: string | null;
  transliteration: string;
  meaningArabic: string;
  dialect: Dialect;
  sourceIds: string[];
  /** "cross-checked" = phonetic value confirmed via a secondary source rather than a direct CDO dialect-tagged headword. */
  confidence: "verified" | "cross-checked";
  usageNoteArabic?: string;
}

export const categoryLabels: Record<VocabCategory, string> = {
  greetings: "تحية",
  numbers: "الأرقام",
  pronouns: "الضمائر",
  nouns: "أسماء شائعة",
  adjectives: "صفات",
  verbs: "أفعال شائعة",
};
