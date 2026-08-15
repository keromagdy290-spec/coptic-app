import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { vocabulary } from "../data/vocabulary";
import { categoryLabels, type VocabCategory } from "../data/vocabTypes";
import { VocabCard } from "../components/VocabCard";
import { useVocabProgress } from "../hooks/useVocabProgress";
import { SpeechDisclaimer } from "../components/SpeechDisclaimer";
import { VocabularyQuiz } from "./VocabularyQuiz";

const CATEGORY_ORDER: VocabCategory[] = ["greetings", "numbers", "pronouns", "nouns", "adjectives", "verbs"];

export function VocabularyPage() {
  const [category, setCategory] = useState<VocabCategory>("greetings");
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"learn" | "quiz">("learn");
  const { known, toggle } = useVocabProgress();

  const words = useMemo(() => vocabulary.filter((w) => w.category === category), [category]);
  const word = words[index];
  const totalKnown = vocabulary.filter((w) => known.has(w.id)).length;

  function selectCategory(c: VocabCategory) {
    setCategory(c);
    setIndex(0);
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-6 px-4 py-8">
      <div className="flex w-full items-center justify-between">
        <Link to="/" className="text-sm text-stone-500 hover:text-stone-700">
          → الرجوع للمستويات
        </Link>
        <span className="text-sm text-stone-500">
          {totalKnown} / {vocabulary.length} اتحفظوا
        </span>
      </div>

      <h1 className="text-2xl font-bold text-stone-800">المفردات الأساسية</h1>
      <SpeechDisclaimer />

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

      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORY_ORDER.map((c) => (
          <button
            key={c}
            onClick={() => selectCategory(c)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              category === c
                ? "bg-amber-700 text-white"
                : "border border-stone-300 text-stone-600 hover:bg-stone-100"
            }`}
          >
            {categoryLabels[c]}
          </button>
        ))}
      </div>

      {mode === "learn" ? (
        word && (
          <>
            <VocabCard word={word} known={known.has(word.id)} onToggleKnown={() => toggle(word.id)} />

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="rounded-full border border-stone-300 px-5 py-2 text-stone-600 disabled:opacity-30"
              >
                السابق
              </button>
              <span className="text-sm text-stone-400">
                {index + 1} / {words.length}
              </span>
              <button
                onClick={() => setIndex((i) => Math.min(words.length - 1, i + 1))}
                disabled={index === words.length - 1}
                className="rounded-full border border-stone-300 px-5 py-2 text-stone-600 disabled:opacity-30"
              >
                التالي
              </button>
            </div>
          </>
        )
      ) : (
        <VocabularyQuiz pool={words} />
      )}
    </div>
  );
}
