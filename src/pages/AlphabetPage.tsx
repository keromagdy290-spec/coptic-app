import { useState } from "react";
import { Link } from "react-router-dom";
import { alphabetOrdered } from "../data/alphabet";
import type { Dialect } from "../data/types";
import { DialectToggle } from "../components/DialectToggle";
import { LetterCard } from "../components/LetterCard";
import { useAlphabetProgress } from "../hooks/useAlphabetProgress";
import { SpeechDisclaimer } from "../components/SpeechDisclaimer";
import { AlphabetQuiz } from "./AlphabetQuiz";

export function AlphabetPage() {
  const [index, setIndex] = useState(0);
  const [dialect, setDialect] = useState<Dialect>("both");
  const [mode, setMode] = useState<"learn" | "quiz">("learn");
  const { known, toggle } = useAlphabetProgress();

  const letter = alphabetOrdered[index];
  const progressCount = known.size;

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-6 px-4 py-8">
      <div className="flex w-full items-center justify-between">
        <Link to="/" className="text-sm text-stone-500 hover:text-stone-700">
          → الرجوع للمستويات
        </Link>
        <span className="text-sm text-stone-500">
          {progressCount} / {alphabetOrdered.length} اتحفظوا
        </span>
      </div>

      <h1 className="text-2xl font-bold text-stone-800">الحروف الهجائية القبطية</h1>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex rounded-full border border-stone-300 bg-white p-1 text-sm">
          <button
            onClick={() => setMode("learn")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              mode === "learn" ? "bg-stone-800 text-white" : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            تعلّم
          </button>
          <button
            onClick={() => setMode("quiz")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              mode === "quiz" ? "bg-stone-800 text-white" : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            اختبار
          </button>
        </div>
        <DialectToggle value={dialect} onChange={setDialect} />
      </div>
      <p className="-mt-3 text-xs text-stone-400">
        اختيار اللهجة بيحدّد أي الحروف متاحة في شبكة التنقل تحت — بطاقة النطق دايمًا بتوريك كل التقاليد الصوتية التلاتة
      </p>
      <SpeechDisclaimer />

      {mode === "learn" ? (
        <>
          <LetterCard
            letter={letter}
            known={known.has(letter.id)}
            onToggleKnown={() => toggle(letter.id)}
          />

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="rounded-full border border-stone-300 px-5 py-2 text-stone-600 disabled:opacity-30"
            >
              السابق
            </button>
            <span className="text-sm text-stone-400">
              {index + 1} / {alphabetOrdered.length}
            </span>
            <button
              onClick={() => setIndex((i) => Math.min(alphabetOrdered.length - 1, i + 1))}
              disabled={index === alphabetOrdered.length - 1}
              className="rounded-full border border-stone-300 px-5 py-2 text-stone-600 disabled:opacity-30"
            >
              التالي
            </button>
          </div>

          <div className="mt-4 grid grid-cols-8 gap-2 sm:grid-cols-10">
            {alphabetOrdered.map((l, i) => {
              const inDialect = dialect === "both" || l.dialect === "both" || l.dialect === dialect;
              return (
                <button
                  key={l.id}
                  onClick={() => setIndex(i)}
                  className={`coptic flex h-10 w-10 items-center justify-center rounded-lg text-lg transition-colors ${
                    !inDialect
                      ? "bg-stone-50 text-stone-300"
                      : i === index
                        ? "bg-amber-700 text-white"
                        : known.has(l.id)
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                  title={inDialect ? l.nameArabic : `${l.nameArabic} (مش مستخدم في اللهجة دي)`}
                >
                  {l.lower}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <AlphabetQuiz dialect={dialect} />
      )}
    </div>
  );
}
