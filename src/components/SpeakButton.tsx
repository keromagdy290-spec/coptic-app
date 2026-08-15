import { useSpeech } from "../hooks/useSpeech";

export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  const { speak, supported } = useSpeech();

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      title="نطق تقريبي آلي (مش نطق قبطي حقيقي)"
      aria-label="اسمع النطق التقريبي"
      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-amber-700 ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M3 9v6h4l5 5V4L7 9H3z" />
        <path d="M16.5 12c0-1.77-.77-3.29-2-4.24v8.48c1.23-.95 2-2.47 2-4.24z" />
        <path d="M14.5 3.23v2.06c2.89 1.13 5 4.03 5 7.71s-2.11 6.58-5 7.71v2.06c4.01-1.16 7-4.98 7-9.77s-2.99-8.61-7-9.77z" />
      </svg>
    </button>
  );
}
