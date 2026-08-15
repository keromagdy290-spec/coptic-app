import type { GrammarLesson } from "./grammarTypes";

const ECCLES = ["eccles-bohairic"];
const ECCLES_TASBEHA = ["eccles-bohairic", "tasbeha-lessons"];
const LAMBDIN = ["lambdin-bohairic"];

/**
 * All paradigms verified directly from Lance Eccles' "Outline of Bohairic
 * Coptic Morphology" (read as a PDF, not through AI page-summarization,
 * to avoid the Coptic-Unicode corruption that plagues web-fetched Coptic
 * text) and Lambdin's Bohairic grammar (via coptic.wiki), cross-checked
 * against tasbeha.org's community lesson threads. Examples reuse words
 * already taught in the Level 2 vocabulary where possible.
 */
export const grammar: GrammarLesson[] = [
  {
    id: "articles",
    order: 1,
    titleArabic: "أدوات التعريف والتنكير",
    summaryArabic:
      "القبطي مالوش «حالات إعراب» للاسم زي العربي، لكن أداة التعريف بتحمل الجنس (مذكر/مؤنث) والعدد (مفرد/جمع) بدل الاسم نفسه. فيه شكلين لأداة التعريف: «ضعيفة» (قصيرة، الأشيع استخدامًا) و«قوية» (أطول، بتدي تخصيص أوضح للشيء المقصود).",
    formGroups: [
      {
        groupLabelArabic: "أداة التعريف الضعيفة (الأشيع)",
        items: [
          { labelArabic: "مذكر", coptic: "ⲡ-", transliteration: "p-" },
          { labelArabic: "مؤنث", coptic: "ⲧ-", transliteration: "t-" },
          { labelArabic: "جمع", coptic: "ⲛ-", transliteration: "n-" },
        ],
      },
      {
        groupLabelArabic: "أداة التعريف القوية (تخصيص أوضح)",
        items: [
          { labelArabic: "مذكر", coptic: "ⲡⲓ-", transliteration: "pi-" },
          { labelArabic: "مؤنث", coptic: "ϯ-", transliteration: "ti-" },
          { labelArabic: "جمع", coptic: "ⲛⲓ-", transliteration: "ni-" },
        ],
      },
      {
        groupLabelArabic: "أداة التنكير",
        items: [
          { labelArabic: "مفرد (واحد)", coptic: "ⲟⲩ-", transliteration: "ou-" },
          { labelArabic: "جمع (بعض)", coptic: "ϩⲁⲛ-", transliteration: "han-" },
        ],
      },
    ],
    examples: [
      { coptic: "ⲡⲓⲣⲱⲙⲓ", transliteration: "pi-rōmi", meaningArabic: "الرجل (بالتحديد)" },
      { coptic: "ϯⲥϩⲓⲙⲓ", transliteration: "ti-sshimi", meaningArabic: "المرأة (بالتحديد)" },
      { coptic: "ⲟⲩⲣⲱⲙⲓ", transliteration: "ou-rōmi", meaningArabic: "رجل (واحد، غير محدد)" },
    ],
    asideArabic:
      "ملحوظة صوتية: حروف ⲡ/ⲧ/ⲕ بتتحول لـ ⲫ/ⲑ/ⲭ (ف/ث/خ) لو جت قبل حرف «مجهور تاريخيًا» زي ⲣ أو قبل حرف متحرك مشدّد — عشان كده «ⲡ + ⲣⲱⲙⲓ» (الرجل بالأداة الضعيفة) بتتنطق وتتكتب «ⲫⲣⲱⲙⲓ» مش «ⲡⲣⲱⲙⲓ». القاعدة دي بتأثر على كلمات كتير في القبطي.",
    sourceIds: ECCLES,
  },
  {
    id: "possessives",
    order: 2,
    titleArabic: "الاسم الملكي (ملكي بدل «بتاعي»)",
    summaryArabic:
      "القبطي معندوش ضمير ملكية منفصل زي «بتاعي» — أداة التعريف نفسها بتتغيّر شكلها لتحمل معنى الملكية كمان. يعني «بيتي» مش «ⲡⲁⲏⲓ» + كلمة تانية، دي كلمة واحدة بس أداة التعريف اتحوّلت من ⲡ- لـ ⲡⲁ-.",
    formGroups: [
      {
        groupLabelArabic: "جدول أدوات الملكية (مذكر / مؤنث / جمع)",
        items: [
          { labelArabic: "-ي (أنا)", coptic: "ⲡⲁ- / ⲧⲁ- / ⲛⲁ-", transliteration: "pa- / ta- / na-" },
          { labelArabic: "-ك (انت م.)", coptic: "ⲡⲉⲕ- / ⲧⲉⲕ- / ⲛⲉⲕ-", transliteration: "pek- / tek- / nek-" },
          { labelArabic: "-ه (هو)", coptic: "ⲡⲉϥ- / ⲧⲉϥ- / ⲛⲉϥ-", transliteration: "pef- / tef- / nef-" },
          { labelArabic: "-ها (هي)", coptic: "ⲡⲉⲥ- / ⲧⲉⲥ- / ⲛⲉⲥ-", transliteration: "pes- / tes- / nes-" },
          { labelArabic: "-نا (احنا)", coptic: "ⲡⲉⲛ- / ⲧⲉⲛ- / ⲛⲉⲛ-", transliteration: "pen- / ten- / nen-" },
          { labelArabic: "-كم (انتوا)", coptic: "ⲡⲉⲧⲉⲛ- / ⲧⲉⲧⲉⲛ- / ⲛⲉⲧⲉⲛ-", transliteration: "peten- / teten- / neten-" },
          { labelArabic: "-هم (هم)", coptic: "ⲡⲟⲩ- / ⲧⲟⲩ- / ⲛⲟⲩ-", transliteration: "pou- / tou- / nou-" },
        ],
      },
    ],
    examples: [
      { coptic: "ⲡⲁⲏⲓ", transliteration: "pa-ēi", meaningArabic: "بيتي" },
      { coptic: "ⲡⲉⲕⲓⲱⲧ", transliteration: "pek-iōt", meaningArabic: "أبوك" },
      { coptic: "ⲧⲉϥⲙⲁⲩ", transliteration: "tef-mau", meaningArabic: "أمه" },
    ],
    sourceIds: ECCLES_TASBEHA,
  },
  {
    id: "nominal-sentences",
    order: 3,
    titleArabic: "الجملة الاسمية («ده رجل»)",
    summaryArabic:
      "القبطي معندوش فعل عادي بمعنى «يكون» في جمل زي «أنا رجل» أو «ده بيت». بدل كده بتحط ⲡⲉ (مذكر) أو ⲧⲉ (مؤنث) أو ⲛⲉ (جمع) في الآخر — والاختيار بيتحدد بجنس وعدد الاسم اللي بعد الفاعل (المُسنَد)، مش الفاعل نفسه.",
    formGroups: [
      {
        groupLabelArabic: "أداة الربط (نفس دور «يكون» في الجملة الاسمية)",
        items: [
          { labelArabic: "مذكر", coptic: "ⲡⲉ", transliteration: "pe" },
          { labelArabic: "مؤنث", coptic: "ⲧⲉ", transliteration: "te" },
          { labelArabic: "جمع", coptic: "ⲛⲉ", transliteration: "ne" },
        ],
      },
    ],
    examples: [
      { coptic: "ⲁⲛⲟⲕ ⲡⲉ ⲡⲟⲩⲣⲟ", transliteration: "anok pe pouro", meaningArabic: "أنا الملك" },
      { coptic: "ⲟⲩⲣⲱⲙⲓ ⲡⲉ", transliteration: "ou-rōmi pe", meaningArabic: "ده راجل / هو راجل" },
      {
        coptic: "ⲁⲛⲟⲕ ⲟⲩⲣⲱⲙⲓ ⲡⲉ",
        transliteration: "anok ou-rōmi pe",
        meaningArabic: "أنا راجل",
        noteArabic: "لاحظ إن ⲡⲉ هنا اتفقت مع «راجل» (مذكر) مش مع «أنا» (اللي ممكن يكون لمذكر أو مؤنث)",
      },
    ],
    sourceIds: LAMBDIN.concat(ECCLES),
  },
  {
    id: "present-tense",
    order: 4,
    titleArabic: "تصريف الفعل في المضارع (Present I)",
    summaryArabic:
      "الفعل القبطي نفسه ما بيتغيرش شكله عشان يدل على الزمن — بدل كده بتتحط «سابقة» (بادئة) قبل الفعل تدل على الفاعل، ملزّقة فيه كأنها كلمة واحدة. دي أبسط وأشيع صيغة مضارع، ومبنية هنا على الفعل ⲥⲱⲧⲉⲙ (يسمع) كمثال قياسي.",
    formGroups: [
      {
        groupLabelArabic: "سوابق الفاعل في المضارع + ⲥⲱⲧⲉⲙ (يسمع)",
        items: [
          { labelArabic: "أنا بسمع", coptic: "ϯⲥⲱⲧⲉⲙ", transliteration: "ti-sōtem" },
          { labelArabic: "انت (م) بتسمع", coptic: "ⲕⲥⲱⲧⲉⲙ", transliteration: "k-sōtem" },
          {
            labelArabic: "انتِ بتسمعي",
            coptic: "ⲧⲉⲥⲱⲧⲉⲙ",
            transliteration: "te-sōtem",
          },
          { labelArabic: "هو بيسمع", coptic: "ϥⲥⲱⲧⲉⲙ", transliteration: "f-sōtem" },
          { labelArabic: "هي بتسمع", coptic: "ⲥⲥⲱⲧⲉⲙ", transliteration: "s-sōtem" },
          { labelArabic: "احنا بنسمع", coptic: "ⲧⲉⲛⲥⲱⲧⲉⲙ", transliteration: "ten-sōtem" },
          { labelArabic: "انتوا بتسمعوا", coptic: "ⲧⲉⲧⲉⲛⲥⲱⲧⲉⲙ", transliteration: "teten-sōtem" },
          { labelArabic: "هم بيسمعوا", coptic: "ⲥⲉⲥⲱⲧⲉⲙ", transliteration: "se-sōtem" },
        ],
      },
    ],
    examples: [
      { coptic: "ϥⲥⲱⲧⲉⲙ", transliteration: "f-sōtem", meaningArabic: "هو بيسمع" },
      {
        coptic: "(ⲛ)ϥⲥⲱⲧⲉⲙ ⲁⲛ",
        transliteration: "(n)f-sōtem an",
        meaningArabic: "هو مش بيسمع",
        noteArabic:
          "النفي في معظم صيغ الفعل القبطي بيتم بحصر الفعل بين (ⲛ) اختيارية قبله و ⲁⲛ إجبارية بعده — نفس القاعدة دي بتتطبق على الماضي والمستقبل كمان.",
      },
    ],
    asideArabic:
      "صيغة المؤنث المفرد (ⲧⲉ-) نادرة نسبيًا في البحيري ومعقدة أكتر من باقي الصيغ — غالبًا بتتعوض بصيغة تانية في الكلام العملي.",
    sourceIds: ECCLES,
  },
];

export const grammarOrdered = [...grammar].sort((a, b) => a.order - b.order);
