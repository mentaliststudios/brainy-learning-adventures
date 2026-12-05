/** Browser text-to-speech used as stand-in lesson audio. Calls onEnd only when speech really finished. */
let current: SpeechSynthesisUtterance | null = null;

export function speak(text: string, onEnd?: () => void, rate = 0.85): () => void {
  if (typeof window === "undefined") return () => {};
  const synth = window.speechSynthesis;
  if (!synth) {
    // No TTS: simulate a reading time so lessons still flow.
    const t = window.setTimeout(() => onEnd?.(), Math.max(1200, text.length * 70));
    return () => window.clearTimeout(t);
  }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  u.pitch = 1.1;
  const voice = synth.getVoices().find((v) => v.lang.startsWith("en-US"));
  if (voice) u.voice = voice;
  let ended = false;
  u.onend = () => { if (!ended && current === u) { ended = true; onEnd?.(); } };
  current = u;
  synth.speak(u);
  return () => { ended = true; synth.cancel(); };
}

export function pauseSpeech() { if (typeof window !== "undefined") window.speechSynthesis?.pause(); }
export function resumeSpeech() { if (typeof window !== "undefined") window.speechSynthesis?.resume(); }
export function stopSpeech() { current = null; if (typeof window !== "undefined") window.speechSynthesis?.cancel(); }
