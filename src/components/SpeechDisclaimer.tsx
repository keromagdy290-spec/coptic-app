import { useSpeech } from "../hooks/useSpeech";

export function SpeechDisclaimer() {
  const { supported } = useSpeech();
  if (!supported) return null;

  return (
    <p className="text-xs text-stone-400">
      🔊 زرار السماعة بينطق تقريب آلي من صوت المتصفح (بالحروف اللاتينية) — مش تسجيل نطق قبطي حقيقي.
    </p>
  );
}
