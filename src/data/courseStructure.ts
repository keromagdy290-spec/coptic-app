export interface CourseLevel {
  id: string;
  order: number;
  titleArabic: string;
  descriptionArabic: string;
  status: "available" | "coming-soon";
  path?: string;
}

export const courseLevels: CourseLevel[] = [
  {
    id: "alphabet",
    order: 1,
    titleArabic: "الحروف الهجائية",
    descriptionArabic: "تعلّم شكل ونطق واسم كل حرف في الأبجدية القبطية، باللهجتين البحيرية والصعيدية",
    status: "available",
    path: "/alphabet",
  },
  {
    id: "vocabulary",
    order: 2,
    titleArabic: "المفردات الأساسية",
    descriptionArabic: "التحية، الأرقام، الضمائر، الأسماء والأفعال الشائعة",
    status: "available",
    path: "/vocabulary",
  },
  {
    id: "grammar",
    order: 3,
    titleArabic: "القواعد",
    descriptionArabic: "أدوات التعريف والتنكير، الاسم الملكي، الجملة الاسمية، وتصريف الفعل في المضارع",
    status: "available",
    path: "/grammar",
  },
  {
    id: "sentences",
    order: 4,
    titleArabic: "تكوين الجمل",
    descriptionArabic: "بناء جمل كاملة من المفردات والقواعد اللي اتعلمتها",
    status: "coming-soon",
  },
  {
    id: "conversations",
    order: 5,
    titleArabic: "محادثات ونصوص",
    descriptionArabic: "محادثات تعليمية مؤلَّفة ونصوص حقيقية مبسّطة",
    status: "coming-soon",
  },
];
