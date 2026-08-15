export type Dialect = "bohairic" | "sahidic" | "both";

export type LetterOrigin = "greek" | "demotic";

/**
 * Coptic has no single living pronunciation. This app distinguishes three
 * traditions rather than picking one:
 *  - modernBohairic: the reformed ("Greco-Bohairic") pronunciation used in
 *    Coptic Orthodox churches today.
 *  - oldBohairic: the pre-reform oral tradition preserved by cantors such as
 *    Mikhail Girgis al-Batanouny (Ragheb Moftah Collection, Library of
 *    Congress / AUC) and academically studied in Émile Maher Ishak's 1975
 *    thesis.
 *  - sahidicAcademic: the standard reconstructed academic pronunciation for
 *    Sahidic (no living oral tradition exists for it).
 */
export type PronunciationTradition = "modernBohairic" | "oldBohairic" | "sahidicAcademic";

export interface LetterPronunciation {
  ipa: string;
  /** "pending-research" means the value is a best-effort placeholder, not yet verified against a dedicated source. */
  status: "verified" | "pending-research";
  /** Positional/lexeme-specific variants, e.g. a different sound word-initially vs. word-finally. */
  variantNoteArabic?: string;
}

export interface CopticLetter {
  id: string;
  order: number;
  upper: string;
  lower: string;
  nameCoptic: string;
  nameArabic: string;
  origin: LetterOrigin;
  pronunciation: Record<PronunciationTradition, LetterPronunciation | null>;
  pronunciationNoteArabic: string;
  numericValue: number | null;
  /** Which dialect's alphabet includes this letter at all (orthographic, not pronunciation). */
  dialect: Dialect;
  sourceIds: string[];
}
