import { useState } from "react";
import type { CopticLetter, PronunciationTradition } from "../data/types";
import { SpeakButton } from "./SpeakButton";

const TRADITION_LABELS: Record<PronunciationTradition, string> = {
  modernBohairic: "بحيري حديث (كنسي)",
  oldBohairic: "بحيري قديم (تقليد راغب مفتاح)",
  sahidicAcademic: "صعيدي (أكاديمي)",
};

const TRADITION_ORDER: PronunciationTradition[] = ["modernBohairic", "oldBohairic", "sahidicAcademic"];

export function LetterCard({
  letter,
  known,
  onToggleKnown,
}: {
  letter: CopticLetter;
  known: boolean;
  onToggleKnown: () => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={() => setFlipped((f) => !f)}
        className="flex min-h-64 w-72 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-amber-200 bg-white px-4 py-6 shadow-sm transition-shadow hover:shadow-md"
      >
        {!flipped ? (
          <>
            <span className="coptic text-8xl leading-none text-stone-800">
              {letter.upper}
              {letter.lower}
            </span>
            <span className="mt-2 text-sm text-stone-400">اضغط لمعرفة النطق</span>
          </>
        ) : (
          <div className="flex w-full flex-col items-center gap-2 text-center">
            <span className="text-lg font-semibold text-stone-800">{letter.nameArabic}</span>
            <span className="flex items-center gap-1.5">
              <span className="coptic text-sm text-stone-500">{letter.nameCoptic}</span>
              <SpeakButton text={letter.nameCoptic} />
            </span>

            <div className="mt-2 w-full space-y-1.5 text-sm">
              {TRADITION_ORDER.map((tradition) => {
                const p = letter.pronunciation[tradition];
                return (
                  <div key={tradition} className="rounded-lg bg-stone-50 px-3 py-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-stone-500">{TRADITION_LABELS[tradition]}</span>
                      {p ? (
                        <span className="flex items-center gap-1.5 font-mono text-stone-700">
                          /{p.ipa}/
                          {p.status === "pending-research" && (
                            <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700">
                              قيد المراجعة
                            </span>
                          )}
                        </span>
                      ) : (
                        <span className="text-xs text-stone-400">غير مستخدم</span>
                      )}
                    </div>
                    {p?.variantNoteArabic && (
                      <p className="mt-1 text-right text-[11px] leading-snug text-stone-400">
                        {p.variantNoteArabic}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-1 text-xs leading-relaxed text-stone-500">
              {letter.pronunciationNoteArabic}
            </p>
            {letter.numericValue && (
              <span className="mt-1 rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-500">
                القيمة العددية: {letter.numericValue}
              </span>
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
        {known ? "✓ اتحفظ" : "علّم إني حفظته"}
      </button>
    </div>
  );
}
