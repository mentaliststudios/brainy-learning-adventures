import logo from "@/assets/brainy-logo.jpg.asset.json";
import { cn } from "@/lib/utils";
import type { Book, BookColor } from "@/lib/brainy/types";
import { Lock } from "lucide-react";

const LETTERS: [string, string][] = [["B", "text-leaf"], ["R", "text-berry"], ["A", "text-grape"], ["I", "text-sunny"], ["N", "text-sky"], ["Y", "text-destructive"]];

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display font-extrabold tracking-wide", className)} aria-label="Brainy">
      {LETTERS.map(([l, c]) => <span key={l} className={c} aria-hidden>{l}</span>)}
    </span>
  );
}

export function BrainMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-block overflow-hidden rounded-full bg-card", className)}>
      <img src={logo.url} alt="" className="h-full w-full scale-[1.35] object-cover object-[70%_32%]" />
    </span>
  );
}

export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const mark = size === "lg" ? "h-28 w-28" : size === "md" ? "h-12 w-12" : "h-9 w-9";
  const text = size === "lg" ? "text-6xl" : size === "md" ? "text-3xl" : "text-2xl";
  return (
    <span className={cn("inline-flex items-center gap-2", size === "lg" && "flex-col gap-3", className)}>
      <BrainMark className={mark} />
      <Wordmark className={text} />
    </span>
  );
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
  const st = BOOK_STYLE[book.color];
  return (
    <div className={cn("relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl p-4 text-primary-foreground shadow-soft", st.grad, locked && "grayscale-[0.7] opacity-70", className)}>
      {book.coverImage ? <img src={book.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" /> : (
        <>
          <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-card/20" />
          <span className="absolute -bottom-8 -left-4 h-28 w-28 rounded-full bg-card/15" />
          <span className="relative text-5xl drop-shadow">{book.emoji}</span>
        </>
      )}
      <div className="relative">
        <p className="text-xs font-bold uppercase opacity-90">{book.level}</p>
        <p className="font-display text-xl font-extrabold leading-tight">{book.title}</p>
      </div>
      {locked && (
        <span className="absolute inset-0 grid place-items-center bg-foreground/20">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-card text-foreground shadow-soft"><Lock className="h-6 w-6" /></span>
        </span>
      )}
    </div>
  );
}

export function ProgressRing({ value, size = 96, stroke = 10, className, color = "stroke-primary", children }: { value: number; size?: number; stroke?: number; className?: string; color?: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className={cn("relative inline-grid place-items-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className="fill-none stroke-muted" />
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} strokeLinecap="round" className={cn("fill-none transition-all duration-700", color)} strokeDasharray={c} strokeDashoffset={c - (c * Math.min(100, value)) / 100} />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-center">{children ?? <span className="font-display text-xl font-extrabold">{value}%</span>}</span>
    </div>
  );
}

export function StatCard({ icon, label, value, tone = "bg-accent" }: { icon: React.ReactNode; label: string; value: React.ReactNode; tone?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft">
      <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl", tone)}>{icon}</span>
      <div className="min-w-0">
        <p className="font-display text-2xl font-extrabold leading-none">{value}</p>
        <p className="truncate text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-hero">
      <div className="flex animate-pulse flex-col items-center"><Logo size="lg" /><p className="mt-4 text-muted-foreground">Carregando…</p></div>
    </div>
  );
}
