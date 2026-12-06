import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Check, LockKeyhole, Play, Star } from "lucide-react";
import { StudentHeader, pageHead } from "@/components/brainy/shell";
import { BookCover, BOOK_STYLE, ProgressRing } from "@/components/brainy/brand";
import { Button } from "@/components/ui/button";
import { useSession } from "@/components/brainy/session";
import { progressOf } from "@/lib/brainy/store";
import { bookLessons, bookPercent, isBookUnlocked, isLessonUnlocked } from "@/lib/brainy/progress";

export const Route = createFileRoute("/aluno/livro/$bookId")({ head: () => pageHead("Livro"), component: BookPage });
function BackToBooks() {
  return <Button asChild variant="ghost" className="rounded-xl"><Link to="/aluno"><ArrowLeft className="mr-1 h-4 w-4" /> Minha biblioteca</Link></Button>;
}
function BookPage() {
  const { bookId } = Route.useParams();
  const { state, student } = useSession();
  const book = state.books.find((item) => item.id === bookId);
  if (!student) return null;
  if (!book) return <><StudentHeader /><main className="mx-auto max-w-5xl px-4 py-8"><BackToBooks /><div className="mt-6 rounded-3xl border bg-card p-10 text-center"><BookOpen className="mx-auto h-12 w-12 text-primary" /><h1 className="mt-4 font-display text-2xl font-extrabold">Livro não encontrado</h1><p className="mt-2 text-muted-foreground">Volte à biblioteca para escolher outra aventura.</p></div></main></>;
  const progress = progressOf(state, student.id);
  const unlocked = isBookUnlocked(state.books, state.lessons, student.startBookId, progress, book.id);
  if (!unlocked) return <><StudentHeader /><main className="mx-auto max-w-5xl px-4 py-8"><BackToBooks /><div className="mt-6 rounded-3xl border bg-card p-10 text-center shadow-sm"><LockKeyhole className="mx-auto h-12 w-12 text-muted-foreground" /><h1 className="mt-4 font-display text-2xl font-extrabold">Esta aventura está bloqueada</h1><p className="mt-2 text-muted-foreground">Conclua o livro anterior para desbloquear este.</p><Button asChild className="mt-5 rounded-xl"><Link to="/aluno">Voltar à biblioteca</Link></Button></div></main></>;
  const lessons = bookLessons(state.lessons, book.id);
  const percentage = bookPercent(state.lessons, book.id, progress);
  const completed = lessons.filter((lesson) => progress.completed[lesson.id]).length;
  return <>
    <StudentHeader />
    <main className="mx-auto max-w-5xl px-4 py-7 pb-28 sm:px-6 sm:py-9">
      <BackToBooks />
      <section className={`my-6 grid items-center gap-5 rounded-[2rem] border border-white/70 p-5 shadow-sm sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:p-7 ${BOOK_STYLE[book.color].soft}`}>
        <BookCover book={book} className="mx-auto w-28 sm:w-32" />
        <div className="min-w-0 text-center sm:text-left">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-foreground/60">{book.level} · Sua jornada</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{book.title}</h1>
          <p className="mt-2 text-sm text-foreground/65">Cada lição concluída é uma nova descoberta.</p>
          <div className="mt-4 flex items-center justify-center gap-3 sm:justify-start"><div className="h-2 max-w-xs flex-1 overflow-hidden rounded-full bg-white/70"><div className={`h-full rounded-full ${BOOK_STYLE[book.color].bg}`} style={{ width: `${percentage}%` }} /></div><span className="text-xs font-extrabold tabular-nums">{completed}/{lessons.length}</span></div>
        </div>
        <ProgressRing value={percentage} size={76} stroke={8} color={BOOK_STYLE[book.color].stroke} />
      </section>
      <div className="mb-4 flex items-end justify-between gap-3"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Seu caminho de aprendizagem</p><h2 className="mt-1 font-display text-2xl font-extrabold">Lições do livro</h2></div><span className="pb-1 text-xs font-bold text-muted-foreground">{completed} concluídas</span></div>
      <div className="grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson, index) => {
          const result = progress.completed[lesson.id];
          const available = isLessonUnlocked(state.books, state.lessons, student.startBookId, progress, lesson.id);
          return <article key={lesson.id} className={`student-lesson-card flex min-w-0 items-center gap-4 rounded-2xl border bg-card p-4 sm:p-5 ${result ? "border-success/50" : available ? "border-primary/25" : "border-border opacity-60"}`}>
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${result ? "bg-success/10 text-success" : available ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{result ? <Check className="h-5 w-5" /> : available ? <BookOpen className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}</div>
            <div className="min-w-0 flex-1"><p className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">Lição {String(index + 1).padStart(2, "0")}</p><h3 className="mt-0.5 truncate font-display text-lg font-extrabold">{lesson.title}</h3><p className="mt-1 text-xs font-medium text-muted-foreground">{lesson.stages.length} atividades · {result ? "Concluída" : available ? "Pronta para começar" : "Bloqueada"}</p>{result && <div className="mt-1 flex gap-0.5 text-amber-500" aria-label={`${result.stars} estrelas`}>{Array.from({ length: result.stars }, (_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>}</div>
            {available ? <Button asChild size="sm" variant={result ? "secondary" : "default"} className="shrink-0 rounded-xl"><Link to="/aluno/licao/$lessonId" params={{ lessonId: lesson.id }}>{result ? "Rever" : "Começar"} <Play className="ml-1 h-3.5 w-3.5" /></Link></Button> : <LockKeyhole className="mr-1 h-4 w-4 shrink-0 text-muted-foreground" />}
          </article>;
        })}
      </div>
    </main>
  </>;
}
