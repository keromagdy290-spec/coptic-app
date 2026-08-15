import type { VocabWord } from "./vocabTypes";

/**
 * All entries verified against Coptic Dictionary Online (coptic-dictionary.org,
 * CC BY-SA 4.0, KELLIA project) by reading the rendered Unicode directly from
 * the page, not through AI text summarization (which tends to corrupt Coptic
 * diacritics/demotic letters). Entries marked confidence "cross-checked"
 * (numbers 3, 4, 7, 8) had no Bohairic-tagged CDO headword, so the Bohairic
 * spelling was reconstructed from standard orthography and cross-checked
 * phonetically against st-takla.org's numeral page rather than copied from
 * a Unicode source directly — treat these four as slightly lower confidence.
 */

const CDO = ["cdo"];
const CDO_STTAKLA = ["cdo", "st-takla"];

export const vocabulary: VocabWord[] = [
  // تحية
  { id: "greeting-peace", category: "greetings", bohairic: "ϩⲓⲣⲏⲛⲏ", sahidic: "ⲉⲓⲣⲏⲛⲏ", transliteration: "hirēnē / eirēnē", meaningArabic: "سلام (تحية طقسية، من اليونانية)", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "greeting-hail", category: "greetings", bohairic: "ⲭⲉⲣⲉ", sahidic: "ⲭⲁⲓⲣⲉ", transliteration: "shere / khaire", meaningArabic: "السلام عليك / يا فرح (شائعة في الترانيم)", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "greeting-thanks", category: "greetings", bohairic: "ϣⲉⲡϩⲙⲟⲧ", sahidic: "ϣⲡϩⲙⲟⲧ", transliteration: "shep-hmot", meaningArabic: "شكرًا (حرفيًا «أخذ نعمة»)", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "greeting-farewell", category: "greetings", bohairic: "ⲟⲩϫⲁⲓ", sahidic: "ⲟⲩϫⲁⲓ", transliteration: "oujai", meaningArabic: "مع السلامة (حرفيًا «كن بصحة»)", dialect: "both", sourceIds: CDO, confidence: "verified" },

  // الأرقام
  { id: "number-1", category: "numbers", bohairic: "ⲟⲩⲁⲓ", sahidic: "ⲟⲩⲁ", transliteration: "ouai / oua", meaningArabic: "واحد", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "number-2", category: "numbers", bohairic: "ⲥⲛⲟⲩϯ", sahidic: "ⲥⲛⲁⲩ", transliteration: "snouti / snau", meaningArabic: "اثنان", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "number-3", category: "numbers", bohairic: "ϣⲟⲙⲧ", sahidic: "ϣⲟⲙⲛⲧ", transliteration: "shomt / shomnt", meaningArabic: "ثلاثة", dialect: "both", sourceIds: CDO_STTAKLA, confidence: "cross-checked" },
  { id: "number-4", category: "numbers", bohairic: "ϥⲧⲟⲟⲩ", sahidic: "ϥⲧⲟⲟⲩ", transliteration: "eftoou", meaningArabic: "أربعة", dialect: "both", sourceIds: CDO_STTAKLA, confidence: "cross-checked" },
  { id: "number-5", category: "numbers", bohairic: "ϯⲟⲩ", sahidic: "ϯⲟⲩ", transliteration: "tiou", meaningArabic: "خمسة", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "number-6", category: "numbers", bohairic: "ⲥⲟⲟⲩ", sahidic: "ⲥⲟⲟⲩ", transliteration: "soou", meaningArabic: "ستة", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "number-7", category: "numbers", bohairic: "ⲥⲁϣϥ", sahidic: "ⲥⲁϣϥ", transliteration: "sashf", meaningArabic: "سبعة", dialect: "both", sourceIds: CDO_STTAKLA, confidence: "cross-checked" },
  { id: "number-8", category: "numbers", bohairic: "ϣⲙⲏⲛ", sahidic: "ϣⲙⲟⲩⲛ", transliteration: "shmēn / shmoun", meaningArabic: "ثمانية", dialect: "both", sourceIds: CDO_STTAKLA, confidence: "cross-checked" },
  { id: "number-9", category: "numbers", bohairic: "ⲯⲓⲧ", sahidic: "ⲯⲓⲥ", transliteration: "psit / psis", meaningArabic: "تسعة", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "number-10", category: "numbers", bohairic: "ⲙⲏⲧ", sahidic: "ⲙⲏⲧ", transliteration: "mēt", meaningArabic: "عشرة", dialect: "both", sourceIds: CDO, confidence: "verified" },

  // الضمائر
  { id: "pronoun-i", category: "pronouns", bohairic: "ⲁⲛⲟⲕ", sahidic: "ⲁⲛⲟⲕ", transliteration: "anok", meaningArabic: "أنا", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "pronoun-you-m", category: "pronouns", bohairic: "ⲛⲑⲟⲕ", sahidic: "ⲛⲧⲟⲕ", transliteration: "nthok / ntok", meaningArabic: "أنتَ", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "pronoun-he", category: "pronouns", bohairic: "ⲛⲑⲟϥ", sahidic: "ⲛⲧⲟϥ", transliteration: "nthof / ntof", meaningArabic: "هو", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "pronoun-she", category: "pronouns", bohairic: "ⲛⲑⲟⲥ", sahidic: "ⲛⲧⲟⲥ", transliteration: "nthos / ntos", meaningArabic: "هي", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "pronoun-we", category: "pronouns", bohairic: "ⲁⲛⲟⲛ", sahidic: "ⲁⲛⲟⲛ", transliteration: "anon", meaningArabic: "نحن", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "pronoun-they", category: "pronouns", bohairic: "ⲛⲑⲱⲟⲩ", sahidic: "ⲛⲧⲟⲟⲩ", transliteration: "nthōou / ntoou", meaningArabic: "هم", dialect: "both", sourceIds: CDO, confidence: "verified" },

  // أسماء شائعة
  { id: "noun-god", category: "nouns", bohairic: "ⲛⲟⲩϯ", sahidic: "ⲛⲟⲩⲧⲉ", transliteration: "nouti / noute", meaningArabic: "الله", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-water", category: "nouns", bohairic: "ⲙⲱⲟⲩ", sahidic: "ⲙⲟⲟⲩ", transliteration: "mōou / moou", meaningArabic: "ماء", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-bread", category: "nouns", bohairic: "ⲱⲓⲕ", sahidic: "ⲟⲉⲓⲕ", transliteration: "ōik / oeik", meaningArabic: "خبز", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-house", category: "nouns", bohairic: "ⲏⲓ", sahidic: "ⲏⲓ", transliteration: "ēi", meaningArabic: "بيت", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-day", category: "nouns", bohairic: "ⲉϩⲟⲟⲩ", sahidic: "ϩⲟⲟⲩ", transliteration: "ehoou / hoou", meaningArabic: "يوم", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-sun", category: "nouns", bohairic: "ⲣⲏ", sahidic: "ⲣⲏ", transliteration: "rē", meaningArabic: "شمس", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-man", category: "nouns", bohairic: "ⲣⲱⲙⲓ", sahidic: "ⲣⲱⲙⲉ", transliteration: "rōmi / rōme", meaningArabic: "رجل / إنسان", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-woman", category: "nouns", bohairic: "ⲥϩⲓⲙⲓ", sahidic: "ⲥϩⲓⲙⲉ", transliteration: "sshimi / sshime", meaningArabic: "امرأة", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-father", category: "nouns", bohairic: "ⲓⲱⲧ", sahidic: "ⲉⲓⲱⲧ", transliteration: "iōt / eiōt", meaningArabic: "أب", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-mother", category: "nouns", bohairic: "ⲙⲁⲩ", sahidic: "ⲙⲁⲁⲩ", transliteration: "mau / maau", meaningArabic: "أم", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-name", category: "nouns", bohairic: "ⲣⲁⲛ", sahidic: "ⲣⲁⲛ", transliteration: "ran", meaningArabic: "اسم", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-heaven", category: "nouns", bohairic: "ⲫⲉ", sahidic: "ⲡⲉ", transliteration: "phe / pe", meaningArabic: "سماء", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "noun-life", category: "nouns", bohairic: "ⲱⲛϧ", sahidic: "ⲱⲛϩ", transliteration: "ōnkh / ōnh", meaningArabic: "حياة", dialect: "both", sourceIds: CDO, confidence: "verified" },

  // صفات
  { id: "adj-great", category: "adjectives", bohairic: "ⲛⲓϣϯ", sahidic: "ⲛⲟϭ", transliteration: "nishti / nog", meaningArabic: "كبير / عظيم", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "adj-good", category: "adjectives", bohairic: "ⲛⲁⲛⲉ-", sahidic: "ⲛⲁⲛⲟⲩ-", transliteration: "nane- / nanou-", meaningArabic: "جيد / حسن", dialect: "both", sourceIds: CDO, confidence: "verified", usageNoteArabic: "فعل وصفي بيتصرف زي الصفة، وبييجي متلاصق بحرف اللي بعده (نانو-)" },

  // أفعال شائعة
  { id: "verb-be", category: "verbs", bohairic: "ϣⲱⲡⲓ", sahidic: "ϣⲱⲡⲉ", transliteration: "shōpi / shōpe", meaningArabic: "يكون / يصير", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "verb-go", category: "verbs", bohairic: "ⲃⲱⲕ", sahidic: "ⲃⲱⲕ", transliteration: "bōk", meaningArabic: "يذهب", dialect: "both", sourceIds: CDO, confidence: "verified" },
  {
    id: "verb-say",
    category: "verbs",
    bohairic: "ϫⲟⲥ",
    sahidic: "ϫⲱ",
    transliteration: "jos / jō",
    meaningArabic: "يقول",
    dialect: "both",
    sourceIds: CDO,
    confidence: "cross-checked",
    usageNoteArabic: "تنبيه: الشكل ϫⲉ اللي بتشوفه كتير في النصوص غالبًا مش نفس الفعل ده — ده أداة ربط شائعة جدًا معناها «إنّ/أنّ»، مش صيغة الفعل. سهل الالتباس بينهم.",
  },
  { id: "verb-see", category: "verbs", bohairic: "ⲁⲛⲁⲩ", sahidic: "ⲛⲁⲩ", transliteration: "anau / nau", meaningArabic: "يرى", dialect: "both", sourceIds: CDO, confidence: "verified" },
  { id: "verb-love", category: "verbs", bohairic: "ⲙⲉⲓ", sahidic: "ⲙⲉ", transliteration: "mei / me", meaningArabic: "يحب", dialect: "both", sourceIds: CDO, confidence: "verified" },
];
