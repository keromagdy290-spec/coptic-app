import type { CopticLetter, LetterPronunciation } from "./types";

/**
 * modernBohairic / oldBohairic values follow the letter-by-letter table in
 * Wikipedia's "Bohairic Coptic" article (source: wikipedia-bohairic),
 * itself based on Émile Maher Ishak's 1975 Oxford thesis and the Ragheb
 * Moftah Collection recordings. That article explicitly warns that Old
 * Bohairic pronunciation is often lexeme-specific, so treat these as the
 * best documented approximation, not an exhaustive rule. sahidicAcademic
 * values follow the general "Coptic alphabet" article and the Unicode
 * Coptic block names list (sources: wikipedia, unicode).
 */

function verified(ipa: string, variantNoteArabic?: string): LetterPronunciation {
  return { ipa, status: "verified", variantNoteArabic };
}

const BOHAIRIC_SOURCES = ["wikipedia-bohairic", "unicode"];
const SAHIDIC_SOURCES = ["wikipedia", "unicode"];

interface Row {
  id: string;
  order: number;
  upper: string;
  lower: string;
  nameCoptic: string;
  nameArabic: string;
  origin: "greek" | "demotic";
  modernBohairic: string | null;
  modernVariant?: string;
  oldBohairic: string | null;
  oldVariant?: string;
  sahidicAcademic: string | null;
  numericValue: number | null;
  dialect: "bohairic" | "sahidic" | "both";
  note: string;
}

const rows: Row[] = [
  { id: "alfa", order: 1, upper: "Ⲁ", lower: "ⲁ", nameCoptic: "Alfa", nameArabic: "ألفا", origin: "greek", modernBohairic: "a", oldBohairic: "a", sahidicAcademic: "a", numericValue: 1, dialect: "both", note: "زي الفتحة الممدودة في «باب». مع الچينكيم (السطر العلوي) بتتمد لـ /aː/" },
  { id: "vida", order: 2, upper: "Ⲃ", lower: "ⲃ", nameCoptic: "Vida", nameArabic: "فيدا (بيتا)", origin: "greek", modernBohairic: "v", modernVariant: "بحيري حديث: v أول الكلمة، b آخرها أو بعد ساكن", oldBohairic: "w", oldVariant: "بحيري قديم: w أول الكلمة، uː في النص، b آخرها", sahidicAcademic: "β", numericValue: 2, dialect: "both", note: "صعيدي: صوت بين الباء والفاء (شفتين بدون أسنان)" },
  { id: "gamma", order: 3, upper: "Ⲅ", lower: "ⲅ", nameCoptic: "Gamma", nameArabic: "جاما", origin: "greek", modernBohairic: "g / ɣ", modernVariant: "بحيري حديث: g قبل حروف مقفولة، ɣ قبل حروف مفتوحة، ŋ قبل حروف حلقية", oldBohairic: "dʒ / g", oldVariant: "بحيري قديم: أقرب لصوت الجيم الإنجليزية أحيانًا", sahidicAcademic: "k", numericValue: 3, dialect: "both", note: "غالبًا بتيجي في كلمات يونانية الأصل" },
  { id: "dalda", order: 4, upper: "Ⲇ", lower: "ⲇ", nameCoptic: "Dalda", nameArabic: "دلدا (دلتا)", origin: "greek", modernBohairic: "ð", modernVariant: "بحيري حديث: ذال إنجليزية (زي this)، إلا في الأسماء العبرية بتتنطق d", oldBohairic: "d", sahidicAcademic: "t", numericValue: 4, dialect: "both", note: "غالبًا في كلمات يونانية الأصل" },
  { id: "eie", order: 5, upper: "Ⲉ", lower: "ⲉ", nameCoptic: "Eie", nameArabic: "إيي", origin: "greek", modernBohairic: "e", modernVariant: "مع الچينكيم بتتمد لـ /eː/", oldBohairic: "a", oldVariant: "تحوّل ملحوظ: بحيري قديم بينطقها فتحة (a) مش (e)", sahidicAcademic: "ɛ", numericValue: 5, dialect: "both", note: "فتحة قصيرة، زي الفتحة في «بَيت»" },
  { id: "zata", order: 7, upper: "Ⲍ", lower: "ⲍ", nameCoptic: "Zata", nameArabic: "زاتا (زيتا)", origin: "greek", modernBohairic: "z", oldBohairic: "z", sahidicAcademic: "s", numericValue: 7, dialect: "both", note: "زي الزين العربية، بيظهر غالبًا في كلمات يونانية الأصل" },
  { id: "hate", order: 8, upper: "Ⲏ", lower: "ⲏ", nameCoptic: "Hate", nameArabic: "هاتي (إيتا)", origin: "greek", modernBohairic: "iː", modernVariant: "بحيري حديث: تبع إصلاح 1858 اللي قرّبها من نطق اليوناني الحديث η=/i/", oldBohairic: "iː", oldVariant: "أو aː حسب الكلمة", sahidicAcademic: "eː", numericValue: 8, dialect: "both", note: "صعيدي أكاديمي: ياء ممدودة أقرب للنطق اليوناني الكلاسيكي القديم" },
  { id: "thethe", order: 9, upper: "Ⲑ", lower: "ⲑ", nameCoptic: "Thethe", nameArabic: "ثيثا (ثيتا)", origin: "greek", modernBohairic: "θ", modernVariant: "بحيري حديث: ث إنجليزية زي think، إلا بعد ⲥ/ϣ/ⲧ/ⲙ بتبقى t", oldBohairic: "d", oldVariant: "بحيري قديم: d أو dˤ، وأحيانًا t", sahidicAcademic: "tʰ", numericValue: 9, dialect: "both", note: "نمط عام: البحيري القديم بيميل يرجّع الحروف دي لأصلها المجهور (d) بدل المهموس المنفوخ الحديث" },
  { id: "iauda", order: 10, upper: "Ⲓ", lower: "ⲓ", nameCoptic: "Iauda", nameArabic: "يوتا", origin: "greek", modernBohairic: "i / j", modernVariant: "آخر الكلمة i قصيرة، في النص iː، وقبل حرف متحرك تاني بتبقى j", oldBohairic: "i", sahidicAcademic: "iː / j", numericValue: 10, dialect: "both", note: "ياء، إما مد «يي» أو ياء متحركة زي بداية «يد»" },
  { id: "kapa", order: 20, upper: "Ⲕ", lower: "ⲕ", nameCoptic: "Kapa", nameArabic: "كابا (كابّا)", origin: "greek", modernBohairic: "k", oldBohairic: "k", sahidicAcademic: "k", numericValue: 20, dialect: "both", note: "زي الكاف العربية، ثابتة في كل التقاليد" },
  { id: "laula", order: 30, upper: "Ⲗ", lower: "ⲗ", nameCoptic: "Laula", nameArabic: "لاولا (لامدا)", origin: "greek", modernBohairic: "l", oldBohairic: "l", sahidicAcademic: "l", numericValue: 30, dialect: "both", note: "زي اللام العربية" },
  { id: "mi", order: 40, upper: "Ⲙ", lower: "ⲙ", nameCoptic: "Mi", nameArabic: "مي (مو)", origin: "greek", modernBohairic: "m", oldBohairic: "m", sahidicAcademic: "m", numericValue: 40, dialect: "both", note: "زي الميم العربية" },
  { id: "ni", order: 50, upper: "Ⲛ", lower: "ⲛ", nameCoptic: "Ni", nameArabic: "ني (نو)", origin: "greek", modernBohairic: "n", oldBohairic: "n", sahidicAcademic: "n", numericValue: 50, dialect: "both", note: "زي النون العربية" },
  { id: "ksi", order: 60, upper: "Ⲝ", lower: "ⲝ", nameCoptic: "Ksi", nameArabic: "كسي", origin: "greek", modernBohairic: "ks", oldBohairic: "ks", sahidicAcademic: "ks", numericValue: 60, dialect: "both", note: "صوت «كس» مجتمعين، نادر ومعظمه في كلمات يونانية" },
  { id: "o", order: 70, upper: "Ⲟ", lower: "ⲟ", nameCoptic: "O", nameArabic: "أو (أوميكرون)", origin: "greek", modernBohairic: "o", modernVariant: "أول الكلمة o، في النص u، آخرها uː", oldBohairic: "o", oldVariant: "بتتغيّر حسب موقعها في الكلمة: o / oː / u / uː / حتى a أحيانًا", sahidicAcademic: "ɔ", numericValue: 70, dialect: "both", note: "ضمة قصيرة زي «قُل» (القيمة هنا تمثيلية لأشيع موضع)" },
  { id: "pi", order: 80, upper: "Ⲡ", lower: "ⲡ", nameCoptic: "Pi", nameArabic: "پي", origin: "greek", modernBohairic: "p", oldBohairic: "b", sahidicAcademic: "p", numericValue: 80, dialect: "both", note: "لاحظ الفرق: البحيري الحديث اتبع النطق اليوناني p، لكن البحيري القديم والصعيدي القديم كانوا أقرب لصوت الباء" },
  { id: "ro", order: 100, upper: "Ⲣ", lower: "ⲣ", nameCoptic: "Ro", nameArabic: "رو", origin: "greek", modernBohairic: "r", oldBohairic: "r", sahidicAcademic: "r", numericValue: 100, dialect: "both", note: "زي الراء العربية" },
  { id: "sima", order: 200, upper: "Ⲥ", lower: "ⲥ", nameCoptic: "Sima", nameArabic: "سيما (سيجما)", origin: "greek", modernBohairic: "s", modernVariant: "قبل ⲙ بتتحوّل لـ z (ⲥⲙ = zm)", oldBohairic: "s", sahidicAcademic: "s", numericValue: 200, dialect: "both", note: "زي السين العربية" },
  { id: "tau", order: 300, upper: "Ⲧ", lower: "ⲧ", nameCoptic: "Tau", nameArabic: "تاو", origin: "greek", modernBohairic: "t", modernVariant: "قبل حرف مفتوح tˤ، وبعد ⲛ في كلمات يونانية d", oldBohairic: "d", oldVariant: "بحيري قديم: d أو dˤ، أحيانًا برضه t/tˤ", sahidicAcademic: "t", numericValue: 300, dialect: "both", note: "نفس نمط التاء/الثاء: القديم بيميل للمجهور (d)" },
  { id: "ua", order: 400, upper: "Ⲩ", lower: "ⲩ", nameCoptic: "Ua", nameArabic: "أوا (أبسيلون)", origin: "greek", modernBohairic: "i", modernVariant: "بين حرفين متحركين v، قبل ساكن w، وبعد أوميكرون (ⲟⲩ) = u", oldBohairic: "i", oldVariant: "في النص i أو iː، بعد حرف متحرك u أو w", sahidicAcademic: "w", numericValue: 400, dialect: "both", note: "بمفرده نادر؛ غالبًا بيتجمع بعد أوميكرون (ⲟⲩ) ليعطي صوت «و/او»" },
  { id: "fi", order: 500, upper: "Ⲫ", lower: "ⲫ", nameCoptic: "Fi", nameArabic: "في (فاي)", origin: "greek", modernBohairic: "f", oldBohairic: "b", oldVariant: "بحيري قديم: b في معظم الكلمات القبطية، وf في الكلمات اليونانية الأصل", sahidicAcademic: "pʰ", numericValue: 500, dialect: "both", note: "صعيدي: باء منفوخة" },
  { id: "khi", order: 600, upper: "Ⲭ", lower: "ⲭ", nameCoptic: "Khi", nameArabic: "خي", origin: "greek", modernBohairic: "k", modernVariant: "في الكلمات القبطية الأصيلة k، وفي الكلمات اليونانية ʃ قبل حرف مقفول أو x قبل حرف مفتوح", oldBohairic: "k", oldVariant: "نفس التقسيم تقريبًا: k في القبطي، وk/ʃ/x في اليوناني", sahidicAcademic: "kʰ", numericValue: 600, dialect: "both", note: "زي «خريستوس» في الكلمات اليونانية الأصل" },
  { id: "psi", order: 700, upper: "Ⲯ", lower: "ⲯ", nameCoptic: "Psi", nameArabic: "بسي", origin: "greek", modernBohairic: "ps", oldBohairic: "bs", sahidicAcademic: "ps", numericValue: 700, dialect: "both", note: "صوت «بس» مجتمعين، نادر" },
  { id: "oou", order: 800, upper: "Ⲱ", lower: "ⲱ", nameCoptic: "Oou", nameArabic: "أوو (أوميغا)", origin: "greek", modernBohairic: "oː", oldBohairic: "oː", oldVariant: "أو o أو uː حسب الكلمة", sahidicAcademic: "oː", numericValue: 800, dialect: "both", note: "ضمة ممدودة، زي «نور»" },

  { id: "shai", order: 26, upper: "Ϣ", lower: "ϣ", nameCoptic: "Shai", nameArabic: "شاي", origin: "demotic", modernBohairic: "ʃ", oldBohairic: "ʃ", sahidicAcademic: "ʃ", numericValue: 900, dialect: "both", note: "زي الشين العربية، وبتُستخدم كرقم 900 بدل السامبي اليوناني القديم" },
  { id: "fai", order: 27, upper: "Ϥ", lower: "ϥ", nameCoptic: "Fai", nameArabic: "فاي", origin: "demotic", modernBohairic: "f", oldBohairic: "f", sahidicAcademic: "f", numericValue: 90, dialect: "both", note: "زي الفاء العربية، وبتُستخدم كرقم 90 بدل الكوپا اليونانية القديمة" },
  { id: "khai", order: 28, upper: "Ϧ", lower: "ϧ", nameCoptic: "Khai", nameArabic: "خاي", origin: "demotic", modernBohairic: "x", oldBohairic: "x", sahidicAcademic: null, numericValue: null, dialect: "bohairic", note: "خاء عربية مفخّمة، حرف موجود في اللهجة البحيرية بس (مش موجود في الصعيدية الكلاسيكية)" },
  { id: "hori", order: 29, upper: "Ϩ", lower: "ϩ", nameCoptic: "Hori", nameArabic: "هوري", origin: "demotic", modernBohairic: "h", oldBohairic: "h", sahidicAcademic: "h", numericValue: null, dialect: "both", note: "هاء خفيفة، زي الهاء العربية" },
  { id: "janja", order: 30, upper: "Ϫ", lower: "ϫ", nameCoptic: "Janja", nameArabic: "جانجا", origin: "demotic", modernBohairic: "dʒ", modernVariant: "قبل حرف مقفول ʧ، قبل حرف مفتوح dʒ", oldBohairic: "dʒ", oldVariant: "بحيري قديم: صوت ثابت (جيم دايمًا) من غير تغيّر حسب الحرف اللي بعده", sahidicAcademic: "tʃ", numericValue: null, dialect: "both", note: "صعيدي: أقرب لـ«تش»" },
  { id: "cima", order: 31, upper: "Ϭ", lower: "ϭ", nameCoptic: "Cima", nameArabic: "تشيما", origin: "demotic", modernBohairic: "tʃ", oldBohairic: "ʃ", oldVariant: "انعكاس ملحوظ: البحيري القديم بينطقها شين مش تش", sahidicAcademic: "kʲ", numericValue: null, dialect: "both", note: "صعيدي: أقرب لكاف مرقّقة" },
  { id: "ti", order: 32, upper: "Ϯ", lower: "ϯ", nameCoptic: "Ti", nameArabic: "تي", origin: "demotic", modernBohairic: "ti", oldBohairic: "di", sahidicAcademic: "ti", numericValue: null, dialect: "both", note: "مقطع جاهز في حرف واحد (اختصار لـ ⲧ + ⲓ)؛ القديم بينطقه «دي»" },
];

export const alphabet: CopticLetter[] = rows.map((r) => ({
  id: r.id,
  order: r.order,
  upper: r.upper,
  lower: r.lower,
  nameCoptic: r.nameCoptic,
  nameArabic: r.nameArabic,
  origin: r.origin,
  numericValue: r.numericValue,
  dialect: r.dialect,
  pronunciationNoteArabic: r.note,
  sourceIds: [...new Set([...BOHAIRIC_SOURCES, ...(r.sahidicAcademic ? SAHIDIC_SOURCES : [])])],
  pronunciation: {
    modernBohairic: r.modernBohairic ? verified(r.modernBohairic, r.modernVariant) : null,
    oldBohairic: r.oldBohairic ? verified(r.oldBohairic, r.oldVariant) : null,
    sahidicAcademic: r.sahidicAcademic ? verified(r.sahidicAcademic) : null,
  },
}));

export const alphabetOrdered = [...alphabet].sort((a, b) => a.order - b.order);
