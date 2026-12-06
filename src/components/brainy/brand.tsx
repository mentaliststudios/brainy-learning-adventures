import logo from "@/assets/brainy-logo.jpg.asset.json";
import { cn } from "@/lib/utils";
import type { Book, BookColor } from "@/lib/brainy/types";
import { BookOpen, Lock } from "lucide-react";

const LETTERS: [string, string][] = [["B", "text-leaf"], ["R", "text-berry"], ["A", "text-grape"], ["I", "text-sunny"], ["N", "text-sky"], ["Y", "text-destructive"]];

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("font-display font-extrabold tracking-wide", className)} aria-label="Brainy">{LETTERS.map(([letter, color]) => <span key={letter} className={color} aria-hidden="true">{letter}</span>)}</span>;
}

export function BrainMark({ className }: { className?: string }) {
  return <span className={cn("inline-block overflow-hidden rounded-full bg-card", className)}><img src={logo.url} alt="" className="h-full w-full scale-[1.35] object-cover object-[70%_32%]" /></span>;
}

export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const mark = size === "lg" ? "h-28 w-28" : size === "md" ? "h-12 w-12" : "h-9 w-9";
  const text = size === "lg" ? "text-6xl" : size === "md" ? "text-3xl" : "text-2xl";
  return <span className={cn("inline-flex items-center gap-2", size === "lg" && "flex-col gap-3", className)}><BrainMark className={mark} /><Wordmark className={text} /></span>;
}

export const BOOK_STYLE: Record<BookColor, { bg: string; soft: string; text: string; stroke: string; grad: string; border: string }> = {
  coral: { bg: "bg-coral", soft: "bg-coral/15", text: "text-coral", stroke: "stroke-coral", grad: "bg-linear-to-br from-coral to-sunny", border: "border-coral" },
  sunny: { bg: "bg-sunny", soft: "bg-sunny/20", text: "text-sunny", stroke: "stroke-sunny", grad: "bg-linear-to-br from-sunny to-coral", border: "border-sunny" },
  teal: { bg: "bg-teal", soft: "bg-teal/15", text: "text-teal", stroke: "stroke-teal", grad: "bg-linear-to-br from-teal to-leaf", border: "border-teal" },
  grape: { bg: "bg-grape", soft: "bg-grape/15", text: "text-grape", stroke: "stroke-grape", grad: "bg-linear-to-br from-grape to-berry", border: "border-grape" },
  sky: { bg: "bg-sky", soft: "bg-sky/15", text: "text-sky", stroke: "stroke-sky", grad: "bg-linear-to-br from-sky to-teal", border: "border-sky" },
  leaf: { bg: "bg-leaf", soft: "bg-leaf/15", text: "text-leaf", stroke: "stroke-leaf", grad: "bg-linear-to-br from-leaf to-sunny", border: "border-leaf" },
};
export const BOOK_COLORS = Object.keys(BOOK_STYLE) as BookColor[];

export function BookCover({ book, locked, className }: { book: Book; locked?: boolean; className?: string }) {
  const style = BOOK_STYLE[book.color];
  return (
    <div className={cn("student-book-cover relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl p-4 text-primary-foreground", style.grad, locked && "grayscale-[0.65] opacity-65", className)}>
      {book.coverImage ? <img src={book.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" /> : (
        <>
          <span className="absolute -right-7 -top-8 h-32 w-32 rounded-full border-[18px] border-white/15" />
          <span className="absolute -bottom-10 -left-7 h-36 w-36 rounded-full bg-white/10" />
          <span className="absolute right-4 top-1/2 grid h-20 w-20 -translate-y-1/2 place-items-center rounded-[1.6rem] border border-white/25 bg-white/20 shadow-lg backdrop-blur-sm">
            <BookOpen className="h-10 w-10 text-white drop-shadow-sm" strokeWidth={1.7} />
          </span>
          <span className="relative inline-flex w-fit items-center rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white">{book.level}</span>
        </>
      )}
      <div className="relative z-10 max-w-[85%]">
        <p className="font-display text-xl font-extrabold leading-tight text-white drop-shadow-sm">{book.title}</p>
      </div>
      {locked && <span className="absolute inset-0 z-20 grid place-items-center bg-slate-900/25"><span className="grid h-14 w-14 place-items-center rounded-full bg-white text-slate-700 shadow-xl"><Lock className="h-6 w-6" /></span></span>}
    </div>
  );
}

export function ProgressRing({ value, size = 96, stroke = 10, className, color = "stroke-primary", children }: { value: number; size?: number; stroke?: number; className?: string; color?: string; children?: React.ReactNode }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className={cn("relative inline-grid place-items-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} className="fill-none stroke-muted" /><circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} strokeLinecap="round" className={cn("fill-none transition-all duration-700", color)} strokeDasharray={circumference} strokeDashoffset={circumference - (circumference * Math.min(100, value)) / 100} /></svg>
      <span className="absolute inset-0 grid place-items-center text-center">{children ?? <span className="font-display text-xl font-extrabold">{value}%</span>}</span>
    </div>
  );
}

export function StatCard({ icon, label, value, tone = "bg-accent" }: { icon: React.ReactNode; label: string; value: React.ReactNode; tone?: string }) {
  return <div className="student-stat-card flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4"><span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", tone)}>{icon}</span><div className="min-w-0"><p className="font-display text-2xl font-extrabold leading-none tabular-nums">{value}</p><p className="mt-1 truncate text-xs font-semibold text-muted-foreground">{label}</p></div></div>;
}

export function LoadingScreen() {
  return <div className="grid min-h-screen place-items-center bg-hero"><div className="flex animate-pulse flex-col items-center"><Logo size="lg" /><p className="mt-4 text-muted-foreground">Carregando…</p></div></div>;
}
