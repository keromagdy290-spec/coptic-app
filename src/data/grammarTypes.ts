export interface GrammarForm {
  labelArabic: string;
  coptic: string;
  transliteration: string;
}

export interface GrammarFormGroup {
  groupLabelArabic: string;
  items: GrammarForm[];
}

export interface GrammarExample {
  coptic: string;
  transliteration: string;
  meaningArabic: string;
  noteArabic?: string;
}

export interface GrammarLesson {
  id: string;
  order: number;
  titleArabic: string;
  summaryArabic: string;
  formGroups: GrammarFormGroup[];
  examples: GrammarExample[];
  asideArabic?: string;
  sourceIds: string[];
}
