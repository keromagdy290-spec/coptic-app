import { useState } from "react";
import type { VocabWord } from "../data/vocabTypes";
import { SpeakButton } from "./SpeakButton";

export function VocabCard({
  word,
  known,
  onToggleKnown,
}: {
  word: VocabWord;
  known: boolean;
  onToggleKnown: () => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={() => setFlipped((f) => !f)}
        className="flex min-h-64 w-80 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-amber-200 bg-white px-6 py-6 text-center shadow-sm transition-shadow hover:shadow-md"
      >
        {!flipped ? (
          <>
            <span className="coptic text-5xl leading-snug text-stone-800">{word.bohairic}</span>
            {word.sahidic && word.sahidic !== word.bohairic && (
              <span className="coptic text-2xl text-stone-400">{word.sahidic}</span>
            )}
            <span className="mt-2 text-sm text-stone-400">اضغط لمعرفة المعنى</span>
          </>
        ) : (
          <div className="flex w-full flex-col items-center gap-2">
            <span className="text-xl font-semibold text-stone-800">{word.meaningArabic}</span>
            <span className="flex items-center gap-1.5">
              <span className="text-sm text-stone-500">{word.transliteration}</span>
              <SpeakButton text={word.transliteration} />
            </span>
            {word.confidence === "cross-checked" && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-700">
                نطق مُراجَع تقاطعيًا، مش موثّق مباشرة بحيري في CDO
              </span>
            )}
            {word.usageNoteArabic && (
              <p className="mt-1 text-xs leading-relaxed text-stone-500">{word.usageNoteArabic}</p>
            )}
          </div>
        )}
      </button>
      <button
        onClick={onToggleKnown}
        className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
          known
            ? "bg-emerald-600 text-white"
            : "border border-stone-300 text-stone-500 hover:bg-stone-100"
        }`}
      >
        {known ? "✓ اتحفظت" : "علّم إني حفظتها"}
      </button>
    </div>
  );
}
