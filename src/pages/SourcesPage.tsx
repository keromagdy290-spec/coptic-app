import { Link } from "react-router-dom";
import { sources, type LicenseStatus } from "../data/sources";

const STATUS_LABEL: Record<LicenseStatus, string> = {
  clear: "رخصة واضحة للاستخدام",
  "needs-permission": "محتاج إذن رسمي",
  unknown: "الوضع غير معروف بعد",
};

const STATUS_STYLE: Record<LicenseStatus, string> = {
  clear: "bg-emerald-100 text-emerald-800",
  "needs-permission": "bg-amber-100 text-amber-800",
  unknown: "bg-stone-200 text-stone-600",
};

export function SourcesPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-sm text-stone-500 hover:text-stone-700">
          → الرجوع للمستويات
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-stone-800">المصادر</h1>
        <p className="mt-2 text-sm leading-relaxed text-stone-500">
          التطبيق ده مبني على بحث ومراجعة مصادر معتمدة أكاديميًا وكنسيًا. الجدول ده بيوضح كل مصدر
          استخدمناه أو بنراجع بيه، وحالة الترخيص بتاعته — عشان الشفافية، ولأن التطبيق شخصي ومجاني
          دلوقتي بس ممكن يتوسّع لاحقًا.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {sources.map((s) => (
          <div key={s.id} className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-amber-800 hover:underline"
              >
                {s.nameArabic}
              </a>
              <span className={`rounded-full px-3 py-1 text-xs ${STATUS_STYLE[s.licenseStatus]}`}>
                {STATUS_LABEL[s.licenseStatus]}
              </span>
            </div>
            <p className="mt-1 text-sm text-stone-600">{s.descriptionArabic}</p>
            <p className="mt-2 text-xs text-stone-400">{s.licenseNoteArabic}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
