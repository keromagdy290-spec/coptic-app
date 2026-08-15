function normalizeForSpeech(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[-˘˺]/g, " ");
}

const supported = typeof window !== "undefined" && "speechSynthesis" in window;

export function useSpeech() {
  function speak(text: string) {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(normalizeForSpeech(text));
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  return { speak, supported };
}
