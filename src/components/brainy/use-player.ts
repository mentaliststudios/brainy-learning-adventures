import { useCallback, useEffect, useRef, useState } from "react";
import { pauseSpeech, resumeSpeech, speak, stopSpeech } from "@/lib/brainy/speech";

export type PlayState = "idle" | "playing" | "paused" | "ended";

/**
 * Play/pause/replay only: there is deliberately no seek or skip.
 * Uses an uploaded audio file when present, otherwise browser text-to-speech.
 */
export function usePlayer(text: string, mediaUrl?: string, onEnded?: () => void) {
  const [state, setState] = useState<PlayState>("idle");
  const [plays, setPlays] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const cancel = useRef<() => void>(() => {});
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;

  const finish = useCallback(() => { setState("ended"); endedRef.current?.(); }, []);

  const start = useCallback(() => {
    setPlays((p) => p + 1);
    setState("playing");
    if (mediaUrl) {
      audio.current?.pause();
      const a = new Audio(mediaUrl);
      audio.current = a;
      a.onended = finish;
      void a.play().catch(() => setState("idle"));
    } else {
      cancel.current();
      cancel.current = speak(text, finish);
    }
  }, [text, mediaUrl, finish]);

  const pause = useCallback(() => {
    if (state !== "playing") return;
    if (mediaUrl) audio.current?.pause(); else pauseSpeech();
    setState("paused");
  }, [state, mediaUrl]);

  const resume = useCallback(() => {
    if (mediaUrl) void audio.current?.play(); else resumeSpeech();
    setState("playing");
  }, [mediaUrl]);

  /** Leaving the lesson stops playback completely; the clip must be heard again from the start. */
  const stop = useCallback(() => {
    cancel.current(); audio.current?.pause(); stopSpeech();
    setState((s) => (s === "ended" ? s : "idle"));
  }, []);

  useEffect(() => () => { cancel.current(); audio.current?.pause(); stopSpeech(); }, []);

  const toggle = () => (state === "playing" ? pause() : state === "paused" ? resume() : start());
  return { state, plays, toggle, replay: start, stop };
}
