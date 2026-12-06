import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Pause, Play, RotateCcw, Square, Volume2, Check } from "lucide-react";
import { toast } from "sonner";
import type { Item, Stage } from "@/lib/brainy/types";
import { speak } from "@/lib/brainy/speech";
import { cn } from "@/lib/utils";
import { usePlayer, type PlayState } from "./use-player";
import { celebrate } from "./confetti";

export interface StageProps {
  stage: Stage;
  paused: boolean;
  review: boolean;
  onDone: () => void;
  onMistake: () => void;
  onPlay: () => void;
  onRecording?: (dataUrl: string) => void;
}

function ItemArt({ item, className }: { item: Item; className?: string }) {
  return item.image ? <img src={item.image} alt={item.word} className={cn("h-24 w-24 rounded-xl object-cover", className)} /> : <span className={cn("text-6xl", className)} aria-hidden>{item.emoji}</span>;
}

export function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-14 items-center gap-1.5" aria-hidden>
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span key={i} className="w-2 rounded-full bg-primary" animate={active ? { height: [10, 20 + ((i * 7) % 30), 10] } : { height: 8 }} transition={{ repeat: active ? Infinity : 0, duration: 0.6 + (i % 4) * 0.12, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

export function PlayControls({ state, toggle, replay }: { state: PlayState; toggle: () => void; replay: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <button onClick={toggle} aria-label={state === "playing" ? "Pause" : "Play"} className="tap grid h-24 w-24 place-items-center rounded-full bg-primary text-primary-foreground shadow-pop transition active:translate-y-1 active:shadow-none">
        {state === "playing" ? <Pause className="h-10 w-10" /> : <Play className="ml-1 h-10 w-10" />}
      </button>
      {state === "ended" && (
        <button onClick={replay} aria-label="Replay" className="tap grid h-16 w-16 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-soft"><RotateCcw className="h-7 w-7" /></button>
      )}
    </div>
  );
}

function usePauseOnBlur(paused: boolean, stop: () => void) {
  useEffect(() => { if (paused) stop(); }, [paused, stop]);
}

export function AudioStage({ stage, paused, review, onDone, onPlay }: StageProps) {
  const p = usePlayer(stage.text ?? "", stage.mediaUrl, onDone);
  usePauseOnBlur(paused, p.stop);
  useEffect(() => { if (review) onDone(); }, [review, onDone]);
  useEffect(() => { if (p.plays) onPlay(); }, [p.plays, onPlay]);
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <Volume2 className="h-14 w-14 text-primary" strokeWidth={1.5} />
      <p className="max-w-2xl font-display text-3xl font-bold leading-snug md:text-4xl">{stage.text}</p>
      <Waveform active={p.state === "playing"} />
      <PlayControls state={p.state} toggle={p.toggle} replay={p.replay} />
      {p.state === "ended" && <p className="flex items-center gap-2 font-bold text-success"><Check className="h-5 w-5" /> Great listening!</p>}
    </div>
  );
}

export function FlashcardsStage({ stage, paused, review, onDone, onPlay }: StageProps) {
  const items = stage.items ?? [];
  const [heard, setHeard] = useState<Set<number>>(new Set());
  const [speaking, setSpeaking] = useState<number | null>(null);
  const cancel = useRef<() => void>(() => {});
  useEffect(() => { if (paused) { cancel.current(); setSpeaking(null); } }, [paused]);
  useEffect(() => () => cancel.current(), []);
  useEffect(() => { if (review || (items.length > 0 && heard.size === items.length)) onDone(); }, [heard, items.length, review, onDone]);
  const play = (i: number, w: string) => {
    onPlay(); setSpeaking(i); cancel.current();
    cancel.current = speak(w, () => { setSpeaking(null); setHeard((h) => new Set(h).add(i)); }, 0.75);
  };
  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-lg font-bold text-muted-foreground">Toque em cada cartão e escute ({heard.size}/{items.length})</p>
      <div className="grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((it, i) => (
          <motion.button key={i} whileTap={{ scale: 0.95 }} onClick={() => play(i, it.word)} className={cn("relative flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl border-4 bg-card p-4 shadow-soft transition", heard.has(i) ? "border-success" : "border-transparent", speaking === i && "border-primary")}>
            {heard.has(i) && <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-success text-primary-foreground"><Check className="h-5 w-5" /></span>}
            <motion.div animate={speaking === i ? { scale: [1, 1.15, 1] } : {}} transition={{ repeat: Infinity, duration: 0.8 }}><ItemArt item={it} className="text-7xl" /></motion.div>
            <span className="font-display text-2xl font-extrabold">{it.word}</span>
            <Volume2 className={cn("h-5 w-5 text-muted-foreground", speaking === i && "text-primary")} />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function MatchStage({ stage, review, onDone, onMistake }: StageProps) {
  const items = stage.items ?? [];
  const pics = useMemo(() => items.map((it, i) => ({ it, i })).sort((a, b) => ((a.i * 7 + 3) % 5) - ((b.i * 7 + 3) % 5)), [items]);
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [shake, setShake] = useState<number | null>(null);
  useEffect(() => { if (review || (items.length > 0 && matched.size === items.length)) onDone(); }, [matched, items.length, review, onDone]);
  const pick = (i: number) => {
    if (sel === null) { toast("Primeiro, toque em uma palavra"); return; }
    if (sel === i) { setMatched((m) => new Set(m).add(i)); speak(items[i]?.word ?? ""); setSel(null); }
    else { onMistake(); setShake(i); setTimeout(() => setShake(null), 500); toast("Tente novamente", { description: `Dica: escute a palavra "${items[sel]?.word}" e procure de novo.` }); }
  };
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-6">
      <p className="text-lg font-bold text-muted-foreground">Ligue a palavra à imagem</p>
      <div className="grid w-full grid-cols-2 gap-3 sm:gap-6">
        <div className="flex flex-col gap-3">
          {items.map((it, i) => (
            <button key={i} disabled={matched.has(i)} onClick={() => { setSel(i); speak(it.word); }} className={cn("tap rounded-2xl border-4 bg-card px-3 py-4 font-display text-xl font-extrabold sm:px-4 sm:text-2xl shadow-soft transition", sel === i ? "border-primary bg-accent" : "border-transparent", matched.has(i) && "border-success bg-success/10 text-success")}>
              {it.word}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {pics.map(({ it, i }) => (
            <motion.button key={i} disabled={matched.has(i)} animate={shake === i ? { x: [0, -10, 10, -6, 6, 0] } : {}} onClick={() => pick(i)} className={cn("tap flex items-center justify-center rounded-2xl border-4 border-transparent bg-card py-2 shadow-soft", matched.has(i) && "border-success bg-success/10")} aria-label={matched.has(i) ? it.word : "picture"}>
              <ItemArt item={it} className="h-14 w-14 text-5xl" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SpeakingStage({ stage, paused, review, onDone, onPlay, onRecording }: StageProps) {
  const model = usePlayer(stage.text ?? "", stage.mediaUrl);
  usePauseOnBlur(paused, model.stop);
  const [rec, setRec] = useState<MediaRecorder | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [noMic, setNoMic] = useState(false);
  const completeRecording = useRef(false);
  const mounted = useRef(true);
  const heard = model.state === "ended" || model.plays > 1;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => { if (model.plays) onPlay(); }, [model.plays, onPlay]);
  useEffect(() => { if (review) onDone(); }, [review, onDone]);

  useEffect(() => {
    if (paused && rec?.state === "recording") {
      completeRecording.current = false;
      rec.stop();
    }
  }, [paused, rec]);

  useEffect(() => () => {
    if (rec?.state === "recording") {
      completeRecording.current = false;
      rec.stop();
    }
  }, [rec]);

  const stopRecording = () => {
    if (!rec || rec.state !== "recording") return;
    completeRecording.current = true;
    rec.stop();
  };

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      completeRecording.current = false;
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (!mounted.current) return;
        setRec(null);

        if (!completeRecording.current) return;

        const blob = new Blob(chunks, { type: recorder.mimeType });
        const recordingUrl = URL.createObjectURL(blob);
        setUrl(recordingUrl);
        void new Audio(recordingUrl).play();

        const reader = new FileReader();
        reader.onload = () => {
          if (mounted.current && typeof reader.result === "string") onRecording?.(reader.result);
        };
        reader.readAsDataURL(blob);
        onDone();
      };
      recorder.start();
      setRec(recorder);
    } catch {
      setNoMic(true);
    }
  };
  return (
    <div className="flex flex-col items-center gap-7 text-center">
      <p className="max-w-2xl font-display text-2xl font-bold sm:text-3xl md:text-4xl">“{stage.text}”</p>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <PlayControls state={model.state} toggle={model.toggle} replay={model.replay} />
          <span className="text-sm font-bold text-muted-foreground">1. Listen</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <motion.button disabled={!heard} onClick={() => (rec ? stopRecording() : void start())} animate={rec ? { scale: [1, 1.08, 1] } : {}} transition={{ repeat: Infinity, duration: 1 }} className={cn("tap grid h-24 w-24 place-items-center rounded-full text-primary-foreground shadow-soft transition disabled:opacity-40", rec ? "bg-destructive" : "bg-grape")} aria-label={rec ? "Stop recording" : "Tap to record"}>
            {rec ? <Square className="h-9 w-9" /> : <Mic className="h-10 w-10" />}
          </motion.button>
          <span className="text-sm font-bold text-muted-foreground">{rec ? "Recording… tap to stop" : "2. Tap to record"}</span>
        </div>
      </div>
      {url && (
        <button onClick={() => void new Audio(url).play()} className="flex items-center gap-2 rounded-full bg-success/15 px-5 py-3 font-bold text-success"><Volume2 className="h-5 w-5" /> Listen to my voice</button>
      )}
      {noMic && !url && (
        <div className="max-w-md rounded-2xl bg-secondary p-4 text-sm">
          <p className="font-bold">Não conseguimos acessar o microfone.</p>
          <p className="text-muted-foreground">Permita o microfone no navegador, ou repita a frase em voz alta com o professor e toque abaixo.</p>
          <button onClick={() => { setUrl(null); onDone(); toast.success("Muito bem!"); }} className="mt-3 rounded-xl bg-primary px-4 py-2 font-bold text-primary-foreground">Eu falei em voz alta</button>
        </div>
      )}
    </div>
  );
}

export function VideoStage({ stage, paused, review, onDone, onPlay }: StageProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const maxT = useRef(0);
  const [vState, setVState] = useState<PlayState>("idle");
  const story = usePlayer(stage.text ?? "", undefined, onDone);

  useEffect(() => {
    const video = ref.current;
    return () => {
      video?.pause();
    };
  }, []);

  useEffect(() => { if (review) onDone(); }, [review, onDone]);
  useEffect(() => { if (story.plays) onPlay(); }, [story.plays, onPlay]);
  useEffect(() => {
    if (!paused) return;
    story.stop();
    ref.current?.pause();
    setVState((current) => (current === "playing" ? "paused" : current));
  }, [paused, story.stop]);

  const scenes = stage.items ?? [];
  if (stage.mediaUrl) {
    const toggle = () => {
      const video = ref.current;
      if (!video) return;

      if (vState === "playing") {
        video.pause();
        setVState("paused");
        return;
      }

      if (vState === "ended") {
        video.currentTime = 0;
        maxT.current = 0;
      }

      void video.play().then(() => {
        setVState("playing");
        onPlay();
      }).catch(() => {
        setVState("idle");
        toast.error("Não foi possível reproduzir este vídeo. Tente novamente.");
      });
    };
    return (
      <div className="flex w-full max-w-3xl flex-col items-center gap-5">
        <video ref={ref} src={stage.mediaUrl} playsInline disablePictureInPicture controls={false} className="aspect-video w-full rounded-3xl bg-foreground shadow-soft"
          onTimeUpdate={(e) => { maxT.current = Math.max(maxT.current, e.currentTarget.currentTime); }}
          onSeeking={(e) => { if (e.currentTarget.currentTime > maxT.current + 0.5) e.currentTarget.currentTime = maxT.current; }}
          onEnded={() => { setVState("ended"); onDone(); }} onContextMenu={(e) => e.preventDefault()} />
        <PlayControls state={vState} toggle={toggle} replay={toggle} />
      </div>
    );
  }
  const sentences = (stage.text ?? "").split(/(?<=\.)\s+/);
  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-3xl bg-linear-to-br from-sky/30 via-sunny/30 to-coral/30 shadow-soft">
        <div className="flex gap-6">
          {scenes.map((s, i) => (
            <motion.span key={i} className="text-6xl md:text-7xl" animate={story.state === "playing" ? { y: [0, -18, 0], rotate: [0, i % 2 ? 8 : -8, 0] } : {}} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.25 }}>{s.emoji}</motion.span>
          ))}
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-card/80 px-3 py-1 text-sm font-bold">Hora da história</span>
      </div>
      <div className="space-y-1 text-center">
        {sentences.map((t, i) => <p key={i} className="font-display text-2xl font-bold">{t}</p>)}
      </div>
      <PlayControls state={story.state} toggle={story.toggle} replay={story.replay} />
    </div>
  );
}

export function QuizStage({ stage, review, onDone, onMistake }: StageProps) {
  const qs = stage.questions ?? [];
  const [qi, setQi] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [right, setRight] = useState(false);
  const [hint, setHint] = useState(false);
  const q = qs[qi];
  useEffect(() => { if (review || qs.length === 0) onDone(); }, [review, qs.length, onDone]);
  useEffect(() => { if (q) speak(q.prompt); }, [q]);
  if (!q) return <div className="text-center"><span className="text-7xl"></span><p className="mt-4 font-display text-3xl font-extrabold">All done!</p></div>;
  const choose = (i: number) => {
    if (right) return;
    if (i === q.answer) {
      setRight(true); celebrate(false); speak("Great job!");
      setTimeout(() => { setRight(false); setHint(false); setWrong(null); if (qi + 1 >= qs.length) { setQi(qi + 1); onDone(); } else setQi(qi + 1); }, 1100);
    } else { onMistake(); setWrong(i); setHint(true); speak("Try again!"); setTimeout(() => setWrong(null), 600); }
  };
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-6">
      <p className="text-sm font-bold text-muted-foreground">Question {qi + 1} / {qs.length}</p>
      <button onClick={() => speak(q.prompt)} className="flex items-center gap-3 font-display text-3xl font-extrabold md:text-4xl"><Volume2 className="h-8 w-8 text-primary" />{q.prompt}</button>
      <div className="grid w-full grid-cols-3 gap-2 sm:gap-4">
        {q.options.map((o, i) => (
          <motion.button key={i} whileTap={{ scale: 0.95 }} animate={wrong === i ? { x: [0, -12, 12, -8, 8, 0] } : {}} onClick={() => choose(i)} className={cn("flex aspect-square flex-col items-center justify-center gap-2 rounded-3xl border-4 bg-card shadow-soft", right && i === q.answer ? "border-success bg-success/10" : "border-transparent", wrong === i && "border-destructive")} aria-label={o.word}>
            <ItemArt item={o} className="text-5xl sm:text-6xl md:text-8xl" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>{hint && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-sunny/25 px-5 py-3 font-bold">Dica: {q.hint}</motion.p>}</AnimatePresence>
    </div>
  );
}

export const STAGE_COMPONENTS = { audio: AudioStage, flashcards: FlashcardsStage, match: MatchStage, speaking: SpeakingStage, quiz: QuizStage, video: VideoStage } as const;
export const STAGE_META: Record<Stage["type"], { label: string; emoji: string; locked: string }> = {
  audio: { label: "Áudio", emoji: "A", locked: "Escute até o final!" },
  flashcards: { label: "Flashcards", emoji: "F", locked: "Toque e escute todas as cartas!" },
  match: { label: "Ligar", emoji: "L", locked: "Ligue todas as palavras!" },
  speaking: { label: "Fala", emoji: "V", locked: "Escute e grave a sua voz!" },
  quiz: { label: "Quiz", emoji: "Q", locked: "Responda todas as perguntas!" },
  video: { label: "Vídeo", emoji: "H", locked: "Assista até o final!" },
};
