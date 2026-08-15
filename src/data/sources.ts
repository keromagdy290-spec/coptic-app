export type LicenseStatus = "clear" | "needs-permission" | "unknown";

export interface Source {
  id: string;
  nameArabic: string;
  nameEnglish?: string;
  url: string;
  descriptionArabic: string;
  licenseStatus: LicenseStatus;
  licenseNoteArabic: string;
  kind: "dictionary" | "course" | "audio" | "archive";
}

/**
 * Curated by the user from sources trusted among Coptic academics and
 * church-language practitioners. licenseStatus reflects reuse rights for
 * bundling content INTO the app's own dataset, not just linking out to
 * the source (which is always fine).
 */
export const sources: Source[] = [
  {
    id: "cdo",
    nameArabic: "قاموس Coptic Dictionary Online (CDO)",
    nameEnglish: "Coptic Dictionary Online",
    url: "https://coptic-dictionary.org",
    descriptionArabic:
      "مشروع KELLIA الأكاديمي (أكاديمية برلين للعلوم، الجامعة الحرة ببرلين، جورج تاون، غوتنغن، مونستر) بإشراف Prof. Tonio Sebastian Richter. أدق وأوثق مصدر لغوي رقمي متاح للقبطية.",
    licenseStatus: "clear",
    licenseNoteArabic: "مرخّص CC BY-SA 4.0 — ينفع نستخدمه في بيانات التطبيق بشرط ذكر المصدر.",
    kind: "dictionary",
  },
  {
    id: "labib",
    nameArabic: "قاموس إقلاديوس لبيب",
    url: "https://coptic-treasures.com/book/coptic-arabic-dictionary-labib-klaudioc-claudius/",
    descriptionArabic: "المرجع العربي-القبطي التاريخي الأشهر، مطلع القرن العشرين.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "كتاب ممسوح ضوئيًا بدون رخصة إعادة استخدام واضحة — نراجع بيه يدويًا بس مش هنسحب منه بيانات آليًا.",
    kind: "dictionary",
  },
  {
    id: "magdy-ayad",
    nameArabic: "قاموس الشماس مجدي عياد يوسف",
    url: "https://coptic-treasures.com/book/%D9%82%D8%A7%D9%85%D9%88%D8%B3-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%82%D8%A8%D8%B7%D9%8A%D8%A9-%D8%B9%D8%B1%D8%A8%D9%8A-%D9%82%D8%A8%D8%B7%D9%8A-%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D8%B3/",
    descriptionArabic: "من أكتر القواميس العربية الحديثة تداولًا وسط دارسي القبطية.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "نفس وضع قاموس لبيب — مرجع مراجعة بس لحد ما ناخد إذن رسمي.",
    kind: "dictionary",
  },
  {
    id: "misbah-elnaklon",
    nameArabic: "تطبيق مصباح النقلون",
    url: "https://www.youm7.com/story/2020/8/19/%D8%A7%D9%84%D9%83%D9%86%D9%8A%D8%B3%D8%A9-%D8%AA%D8%AF%D8%B4%D9%86-%D8%A3%D9%88%D9%84-%D9%82%D8%A7%D9%85%D9%88%D8%B3-%D9%82%D8%A8%D8%B7%D9%89-%D8%B9%D8%B1%D8%A8%D9%89-%D9%81%D9%89-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%89-%D8%A8%D8%A7%D8%B3%D9%85/4936928",
    descriptionArabic: "أول قاموس قبطي-عربي إلكتروني معتمد كنسيًا، دشّنته الكنيسة القبطية الأرثوذكسية رسميًا.",
    licenseStatus: "unknown",
    licenseNoteArabic: "لسه محتاجين نتواصل مع الكنيسة رسميًا لمعرفة شروط الاستخدام قبل أي دمج فعلي.",
    kind: "dictionary",
  },
  {
    id: "marcion",
    nameArabic: "برنامج Marcion",
    url: "https://marcion.sourceforge.net/",
    descriptionArabic: "برنامج مجاني بيجمع قواميس Crum و Vycichl و Černý الكلاسيكية.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "القواميس المجمّعة جواه حقوقها غير موضحة بالكامل — للمراجعة الشخصية فقط.",
    kind: "dictionary",
  },
  {
    id: "st-takla",
    nameArabic: "St-Takla.org — قسم تعلّم اللغة القبطية",
    url: "https://st-takla.org/Learn_Languages/01_Learn_Coptic-ta3leem-2ebty/Learn-Coptic_00-index_El-Fehres.html",
    descriptionArabic: "بوابة قبطية عربية ضخمة وموثوقة (أبجدية، أرقام، أيام، أسماء مصرية بالقبطي).",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "موقع كنسي عام — بنستخدمه كمرجع للتحقق والهيكلة، ومحتاجين إذن رسمي لإعادة نشر نصوصه.",
    kind: "course",
  },
  {
    id: "remenkimi",
    nameArabic: "Remenkimi",
    url: "https://remnqymi.com/",
    descriptionArabic: "بوابة بتجمع كذا قاموس قبطي رقمي وبطاقات Anki وكتاب مقدس بحيري-إنجليزي.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "رخصة كل مصدر فرعي جواها مختلفة — نتعامل معاها حالة بحالة.",
    kind: "dictionary",
  },
  {
    id: "ragheb-moftah",
    nameArabic: "مجموعة راغب مفتاح",
    nameEnglish: "Ragheb Moftah Collection",
    url: "https://findingaids.loc.gov/repositories/15/resources/1151",
    descriptionArabic:
      "أعلى مستوى توثيق أكاديمي للصوتيات القبطية — تسجيلات المعلم ميخائيل جرجس البتانوني، محفوظة رقميًا في مكتبة الكونجرس بالتعاون مع الجامعة الأمريكية بالقاهرة. أرشيف «بحيري قديم» أصيل.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "أرشيف أكاديمي محفوظ — حقوق الاستخدام والنشر غير موضحة، للاطلاع والدراسة حاليًا.",
    kind: "archive",
  },
  {
    id: "tasbeha",
    nameArabic: "Tasbeha.org",
    url: "https://tasbeha.org/",
    descriptionArabic: "أشهر وأكبر مكتبة صوتيات وألحان قبطية، مع مكتبة نصوص ومنتدى نشط.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "تسجيلات مجتمعية بدون رخصة إعادة استخدام واضحة.",
    kind: "audio",
  },
  {
    id: "coptic-treasures",
    nameArabic: "مشروع الكنوز القبطية",
    url: "https://coptic-treasures.com/",
    descriptionArabic: "مكتبة كتب وaudio books وaudio sermons قبطية.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "محتوى أرشيفي بدون رخصة واضحة لإعادة النشر.",
    kind: "audio",
  },
  {
    id: "coptic-wave",
    nameArabic: "معهد الألحان - الموجة القبطية",
    url: "https://copticwave.org/alhan/index.htm",
    descriptionArabic: "تعليم الألحان القبطية بالصوت خطوة بخطوة.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "محتوى تعليمي كنسي بدون رخصة واضحة.",
    kind: "audio",
  },
  {
    id: "coptic-for-all",
    nameArabic: "Coptic For All",
    url: "https://copticlearn.me/",
    descriptionArabic: "منصة تعليمية مجانية حديثة فيها مكتبة ألحان ومصادر صوتية للمبتدئين.",
    licenseStatus: "unknown",
    licenseNoteArabic: "منصة حديثة — شروط إعادة الاستخدام لسه محتاجة مراجعة.",
    kind: "course",
  },
  {
    id: "forvo",
    nameArabic: "Forvo",
    url: "https://forvo.com/languages/cop",
    descriptionArabic: "قاموس نطق تجميعي (مساهمات مستخدمين) بيغطي القبطية.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "Forvo عندها شروط استخدام صريحة ضد إعادة النشر بدون ترخيص مدفوع.",
    kind: "audio",
  },
  {
    id: "wikipedia-bohairic",
    nameArabic: "ويكيبيديا — مقالة «Bohairic Coptic» (جدول النطق الكنسي/القديم)",
    nameEnglish: "Wikipedia: Bohairic Coptic",
    url: "https://en.wikipedia.org/wiki/Bohairic_Coptic",
    descriptionArabic:
      "جدول مقارنة حرف-بحرف بين النطق البحيري الحديث (الكنسي/اليوناني) والبحيري القديم، مبني على أطروحة إيميل ماهر إسحق (أكسفورد 1975) وتسجيلات مجموعة راغب مفتاح.",
    licenseStatus: "clear",
    licenseNoteArabic:
      "مرخّص CC BY-SA — لكن المقالة نفسها بتنبّه إن النطق البحيري القديم كتير منه «مرتبط بالكلمة نفسها» (lexeme-specific)، فأي جدول مختصر زي ده هيفضل تقريبي مش شامل 100%.",
    kind: "dictionary",
  },
  {
    id: "kellia-lexicon",
    nameArabic: "معجم KELLIA الشامل (بيانات TEI-XML الكاملة)",
    nameEnglish: "Comprehensive Coptic Lexicon (KELLIA, TEI-XML)",
    url: "https://github.com/KELLIA/dictionary",
    descriptionArabic:
      "الملف الخام اللي مبني عليه موقع CDO — 11,284 مدخل معجمي (BBAW Lexicon of Coptic Egyptian + DDGLC Lexicon of Greek Loanwords in Coptic)، ده اللي بيشغّل قسم «القاموس الكامل» في التطبيق.",
    licenseStatus: "clear",
    licenseNoteArabic:
      "بيانات المعجم مرخّصة CC BY-SA 4.0 صراحةً (DOI: 10.17169/refubium-2333). استخرجنا منها نسخة مبسّطة آليًا (الشكل، اللهجة، نوع الكلمة، المعنى الإنجليزي) — النسخة المبسّطة دي برضه لازم تفضل بنفس الرخصة (ShareAlike) وموضّح إنها مُعدَّلة عن الأصل.",
    kind: "dictionary",
  },
  {
    id: "eccles-bohairic",
    nameArabic: "Lance Eccles — Outline of Bohairic Coptic Morphology",
    nameEnglish: "Eccles: Outline of Bohairic Coptic Morphology",
    url: "http://www.coptic.org/language/bohairic.pdf",
    descriptionArabic:
      "ملزمة أكاديمية مختصرة ومجانية بتغطي تصريف الأفعال، أدوات التعريف، الضمائر الملكية، والنفي في اللهجة البحيرية — أدق مصدر لقواعد البحيري لقيناه.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "PDF تعليمي منشور مجانًا بدون بيان رخصة صريح — بنستخدمه كمرجع نبني بيه شرح أصلي بالعربي، مش بننسخ نصه.",
    kind: "course",
  },
  {
    id: "tasbeha-lessons",
    nameArabic: "Tasbeha.org — سلسلة دروس Coptic Lesson",
    url: "https://tasbeha.org/community/discussion/10615/coptic-lesson-1-the",
    descriptionArabic: "سلسلة دروس قواعد مكتوبة من أعضاء منتدى تسبها (أدوات التعريف، الملكية، إنتي...)، غير مكتبة الصوتيات بتاعة نفس الموقع.",
    licenseStatus: "needs-permission",
    licenseNoteArabic: "محتوى منتدى مجتمعي — بنستخدمه كمرجع تحقق فقط.",
    kind: "course",
  },
  {
    id: "lambdin-bohairic",
    nameArabic: "Lambdin — Bohairic Grammar (نسخة coptic.wiki)",
    url: "https://coptic.wiki/lambdin_bohairic/",
    descriptionArabic: "نسخة أونلاين من دروس Lambdin لقواعد اللهجة البحيرية، خصوصًا الجملة الاسمية (pe/te/ne).",
    licenseStatus: "unknown",
    licenseNoteArabic: "أصل الكتاب أكاديمي معروف (توماس لامبدن) — وضع النسخة الأونلاين غير موضح.",
    kind: "course",
  },
  {
    id: "wikipedia",
    nameArabic: "ويكيبيديا",
    url: "https://en.wikipedia.org/wiki/Coptic_alphabet",
    descriptionArabic: "مصدر عام للتحقق من بنية الأبجدية والقيم العددية.",
    licenseStatus: "clear",
    licenseNoteArabic: "مرخّص CC BY-SA — ينفع الاستخدام بشرط ذكر المصدر.",
    kind: "dictionary",
  },
  {
    id: "unicode",
    nameArabic: "جدول يونيكود الرسمي للحروف القبطية",
    nameEnglish: "Unicode Coptic Block",
    url: "https://www.unicode.org/charts/nameslist/n_2C80.html",
    descriptionArabic: "المرجع الرسمي لأسماء ورموز كل حرف قبطي في معيار يونيكود.",
    licenseStatus: "clear",
    licenseNoteArabic: "بيانات معيار عام مفتوح للاستخدام كمرجع.",
    kind: "dictionary",
  },
];

export function getSource(id: string): Source | undefined {
  return sources.find((s) => s.id === id);
}
