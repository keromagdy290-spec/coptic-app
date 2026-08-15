import { useEffect, useMemo, useState } from "react";
import type { DictEntry } from "../data/dictionaryTypes";
import { dialectLabelsArabic } from "../data/dictionaryTypes";

const RESULT_LIMIT = 100;

export function DictionaryPage() {
  const [entries, setEntries] = useState<DictEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}kellia-dictionary.json`)
      .then((r) => {
        if (!r.ok) throw new Error("fetch failed");
        return r.json();
      })
      .then(setEntries)
      .catch(() => setError(true));
  }, []);

  const results = useMemo(() => {
    if (!entries) return [];
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return entries.filter(
      (e) => e.h.some((h) => h.w.includes(query.trim())) || e.g.some((g) => g.toLowerCase().includes(q))
    );
  }, [entries, query]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-bold text-stone-800">القاموس الكامل</h1>
      <p className="text-sm text-stone-500">
        {entries ? `${entries.length.toLocaleString("ar-EG")} مدخل من معجم KELLIA الأكاديمي الشامل` : "بيتحمّل..."}
        {error && "معلش، حصل خطأ في تحميل بيانات القاموس."}
      </p>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="دوّر بالقبطي أو بالإنجليزي… (مثال: water أو ⲙⲟⲟⲩ)"
        dir="auto"
        className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-right outline-none focus:border-amber-600"
      />

      {query.trim() && (
        <p className="text-xs text-stone-400">
          {results.length} نتيجة{results.length > RESULT_LIMIT ? ` (بنعرض أول ${RESULT_LIMIT})` : ""}
        </p>
      )}

      <div className="flex flex-col gap-2">
        {results.slice(0, RESULT_LIMIT).map((entry) => (
          <div key={entry.id} className="rounded-xl border border-stone-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              {entry.h.map((h, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="coptic text-lg text-stone-800">{h.w}</span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] text-stone-500">
                    {dialectLabelsArabic[h.d] ?? h.d}
                  </span>
                </span>
              ))}
              {entry.p && <span className="mr-auto text-xs text-stone-400">{entry.p}</span>}
            </div>
            <p className="mt-1 text-sm text-stone-600" dir="ltr">
              {entry.g.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-400">
        بيانات القاموس من{" "}
        <a href="https://coptic-dictionary.org" target="_blank" rel="noreferrer" className="underline">
          Coptic Dictionary Online
        </a>{" "}
        — معجم KELLIA (BBAW / DDGLC / Coptic Scriptorium)، مرخّص{" "}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          CC BY-SA 4.0
        </a>
        . المعاني معروضة بالإنجليزي زي المصدر الأصلي؛ الترجمة العربية للمعاني لسه مش متاحة. البيانات هنا نسخة مبسّطة
        (مُستخرجة آليًا من ملف TEI-XML الأصلي، مش نسخة كاملة من كل الحقول).
      </div>
    </div>
  );
}
