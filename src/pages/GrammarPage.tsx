import { useState } from "react";
import { grammarOrdered } from "../data/grammar";
import { getSource } from "../data/sources";
import { SpeakButton } from "../components/SpeakButton";
import { SpeechDisclaimer } from "../components/SpeechDisclaimer";

export function GrammarPage() {
  const [lessonId, setLessonId] = useState(grammarOrdered[0]?.id);
  const lesson = grammarOrdered.find((l) => l.id === lessonId) ?? grammarOrdered[0];

  if (!lesson) return null;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-stone-800">القواعد</h1>
      <SpeechDisclaimer />

      <div className="flex flex-wrap gap-2">
        {grammarOrdered.map((l) => (
          <button
            key={l.id}
            onClick={() => setLessonId(l.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              l.id === lesson.id
                ? "bg-amber-700 text-white"
                : "border border-stone-300 text-stone-600 hover:bg-stone-100"
            }`}
          >
            {l.order}. {l.titleArabic}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-bold text-stone-800">{lesson.titleArabic}</h2>
        <p className="mt-2 leading-relaxed text-stone-600">{lesson.summaryArabic}</p>

        {lesson.formGroups.map((group, i) => (
          <div key={i} className="mt-6">
            <h3 className="mb-2 text-sm font-semibold text-stone-500">{group.groupLabelArabic}</h3>
            <div className="overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-right text-sm">
                <tbody>
                  {group.items.map((item, j) => (
                    <tr key={j} className={j % 2 === 0 ? "bg-stone-50" : "bg-white"}>
                      <td className="px-4 py-2 text-stone-500">{item.labelArabic}</td>
                      <td className="coptic px-4 py-2 text-lg text-stone-800">{item.coptic}</td>
                      <td className="px-4 py-2 font-mono text-xs text-stone-400">
                        <span className="flex items-center gap-1">
                          {item.transliteration}
                          <SpeakButton text={item.transliteration} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {lesson.asideArabic && (
          <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
            {lesson.asideArabic}
          </div>
        )}

        <h3 className="mb-2 mt-6 text-sm font-semibold text-stone-500">أمثلة</h3>
        <div className="flex flex-col gap-3">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-stone-200 px-4 py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="coptic text-xl text-stone-800">{ex.coptic}</span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-stone-400">
                  {ex.transliteration}
                  <SpeakButton text={ex.transliteration} />
                </span>
              </div>
              <p className="mt-1 text-stone-600">{ex.meaningArabic}</p>
              {ex.noteArabic && <p className="mt-1 text-xs text-stone-400">{ex.noteArabic}</p>}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-100 pt-4 text-xs text-stone-400">
          <span>المصادر:</span>
          {lesson.sourceIds.map((id) => {
            const source = getSource(id);
            return source ? (
              <a
                key={id}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-stone-600"
              >
                {source.nameArabic}
              </a>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}
