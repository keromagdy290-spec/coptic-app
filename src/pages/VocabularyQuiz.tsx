import { useState } from "react";
import type { VocabWord } from "../data/vocabTypes";

const QUESTIONS_PER_ROUND = 10;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface Question {
  word: VocabWord;
  options: VocabWord[];
}

function buildRound(pool: VocabWord[]): Question[] {
  const count = Math.min(QUESTIONS_PER_ROUND, pool.length);
  const picked = shuffle(pool).slice(0, count);
  return picked.map((word) => {
    const distractors = shuffle(pool.filter((w) => w.id !== word.id)).slice(0, 3);
    return { word, options: shuffle([word, ...distractors]) };
  });
}

export function VocabularyQuiz({ pool }: { pool: VocabWord[] }) {
  const [round, setRound] = useState<Question[]>(() => buildRound(pool));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const question = round[current];
  const finished = current >= round.length;

  function restart() {
    setRound(buildRound(pool));
    setCurrent(0);
    setSelected(null);
    setScore(0);
  }

  function choose(id: string) {
    if (selected) return;
    setSelected(id);
    if (id === question.word.id) setScore((s) => s + 1);
  }

  function next() {
    setSelected(null);
    setCurrent((c) => c + 1);
  }

  if (round.length === 0) {
    return <p className="text-stone-500">مفيش كلمات كفاية في القسم ده لعمل اختبار.</p>;
  }

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-stone-200 bg-white px-10 py-12 text-center">
        <h2 className="text-xl font-bold text-stone-800">خلصت الاختبار!</h2>
        <p className="text-4xl font-bold text-amber-700">
          {score} / {round.length}
        </p>
        <button
          onClick={restart}
          className="mt-2 rounded-full bg-stone-800 px-6 py-2 text-white hover:bg-stone-700"
        >
          اختبار جديد
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <span className="text-sm text-stone-400">
        سؤال {current + 1} / {round.length} · النتيجة: {score}
      </span>

      <div className="coptic flex min-h-32 w-full max-w-sm flex-col items-center justify-center rounded-3xl border-2 border-amber-200 bg-white px-6 py-6 text-4xl text-stone-800 shadow-sm">
        {question.word.bohairic}
      </div>
      <p className="text-stone-600">إيه معنى الكلمة دي؟</p>

      <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((opt) => {
          const isCorrect = opt.id === question.word.id;
          const isSelected = opt.id === selected;
          let style = "border-stone-300 text-stone-700 hover:bg-stone-50";
          if (selected) {
            if (isCorrect) style = "border-emerald-500 bg-emerald-50 text-emerald-800";
            else if (isSelected) style = "border-red-400 bg-red-50 text-red-700";
          }
          return (
            <button
              key={opt.id}
              onClick={() => choose(opt.id)}
              className={`rounded-xl border-2 px-4 py-3 text-sm transition-colors ${style}`}
            >
              {opt.meaningArabic}
            </button>
          );
        })}
      </div>

      {selected && (
        <button
          onClick={next}
          className="rounded-full bg-stone-800 px-6 py-2 text-white hover:bg-stone-700"
        >
          {current + 1 === round.length ? "شوف النتيجة" : "التالي"}
        </button>
      )}
    </div>
  );
}
