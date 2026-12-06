import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, Check, Flame, LockKeyhole, Sparkles, Star, Target, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { BookCover, BOOK_STYLE, ProgressRing, StatCard } from "@/components/brainy/brand";
import { useSession } from "@/components/brainy/session";
import { StudentHeader, pageHead } from "@/components/brainy/shell";
import { Button } from "@/components/ui/button";
import { activeBooks, bookLessons, bookPercent, currentBook, isBookUnlocked, nextLesson, streak, totalStars } from "@/lib/brainy/progress";
import { progressOf } from "@/lib/brainy/store";

export const Route = createFileRoute("/aluno/")({
  head: () => pageHead("Área do aluno"),
  component: Home,
});

function Home() {
  const { state, student } = useSession();
  if (!student) return null;

  const progress = progressOf(state, student.id);
  const book = currentBook(state.books, state.lessons, student.startBookId, progress);
  const next = book ? nextLesson(state.lessons, book.id, progress) : undefined;
  const lessons = book ? bookLessons(state.lessons, book.id) : [];
  const completedCount = lessons.filter((lesson) => progress.completed[lesson.id]).length;
  const percentage = book ? bookPercent(state.lessons, book.id, progress) : 0;

  return (
    <>
      <StudentHeader />
      <main className="student-home mx-auto max-w-6xl px-4 py-7 pb-28 sm:px-6 sm:py-9">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">
            <div className="student-avatar grid h-14 w-14 place-items-center rounded-2xl sm:h-16 sm:w-16">
              <UserRound className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.8} />
            </div>
            <div>
              <p className="mb-1 text-sm font-semibold text-muted-foreground">Sua próxima descoberta começa aqui</p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Olá, {student.name.split(" ")[0]}!
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-bold text-foreground shadow-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            Aprender pode ser uma aventura
          </div>
        </motion.section>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_290px]">
          <section className="min-w-0">
            {book ? (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`student-feature relative overflow-hidden rounded-[2rem] p-5 sm:p-7 ${BOOK_STYLE[book.color].soft}`}
              >
                <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/35 blur-2xl" />
                <div className="relative grid items-center gap-6 md:grid-cols-[180px_minmax(0,1fr)]">
                  <div className="mx-auto w-36 sm:w-44">
                    <BookCover book={book} className="w-full shadow-xl" />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-foreground/70">
                      <Award className="h-4 w-4 text-primary" />
                      Seu livro atual
                    </div>
                    <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{book.title}</h2>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/70 sm:text-base">
                      {next ? `Mais um passo e você vai descobrir algo novo: ${next.title}.` : "Você concluiu este livro. Que conquista incrível!"}
                    </p>
                    <div className="my-5 flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/70">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }} className="h-full rounded-full bg-foreground/75" />
                      </div>
                      <span className="min-w-12 text-right text-sm font-extrabold tabular-nums">{percentage}%</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button asChild size="lg" className="student-primary-button min-h-12 rounded-xl px-5">
                        {next ? (
                          <Link to="/aluno/licao/$lessonId" params={{ lessonId: next.id }}>
                            Continuar aprendendo <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        ) : (
                          <Link to="/aluno/livro/$bookId" params={{ bookId: book.id }}>
                            Revisar livro <BookOpen className="ml-1 h-4 w-4" />
                          </Link>
                        )}
                      </Button>
                      <span className="text-xs font-bold text-foreground/65">{completedCount} de {lessons.length} lições concluídas</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="rounded-[2rem] border bg-card p-9 text-center shadow-sm">
                <BookOpen className="mx-auto h-12 w-12 text-primary" />
                <h2 className="mt-4 font-display text-2xl font-extrabold">Sua aventura está sendo preparada</h2>
                <p className="mt-2 text-muted-foreground">Em breve seu professor vai liberar o primeiro livro.</p>
              </div>
            )}

            <div className="mb-4 mt-9 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Explore no seu ritmo</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Minha biblioteca</h2>
              </div>
              <span className="pb-1 text-sm font-semibold text-muted-foreground">{activeBooks(state.books).length} livros</span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {activeBooks(state.books).map((item, index) => {
                const unlocked = isBookUnlocked(state.books, state.lessons, student.startBookId, progress, item.id);
                const percent = bookPercent(state.lessons, item.id, progress);
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 + index * 0.05 }}
                    className="student-book-item min-w-0"
                  >
                    <Button variant="ghost" asChild disabled={!unlocked} className="h-auto w-full rounded-2xl p-0">
                      {unlocked ? (
                        <Link to="/aluno/livro/$bookId" params={{ bookId: item.id }} aria-label={`Abrir ${item.title}`} className="block">
                          <BookCover book={item} className="w-full" />
                        </Link>
                      ) : (
                        <span><BookCover book={item} locked className="w-full" /></span>
                      )}
                    </Button>
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <span className="text-sm font-extrabold leading-snug">{item.title}</span>
                      {unlocked ? (
                        <span className={`shrink-0 text-xs font-extrabold ${BOOK_STYLE[item.color].text}`}>{percent}%</span>
                      ) : (
                        <LockKeyhole className="h-4 w-4 shrink-0 text-muted-foreground" aria-label="Bloqueado" />
                      )}
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${unlocked ? BOOK_STYLE[item.color].bg : "bg-muted-foreground/30"}`} style={{ width: `${unlocked ? percent : 0}%` }} />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{unlocked ? "Continue sua jornada" : "Conclua o livro anterior"}</p>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <StatCard icon={<Flame className="h-5 w-5 text-coral" />} value={`${streak(progress)} dias`} label="Sua sequência de estudos" tone="bg-coral/10" />
            <StatCard icon={<Star className="h-5 w-5 text-amber-500" />} value={totalStars(progress)} label="Estrelas conquistadas" tone="bg-amber-100" />
            <div className="student-goal-card rounded-3xl border bg-card p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><Target className="h-5 w-5" /></div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">Próxima meta</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold">{next ? "Mais uma lição!" : "Livro concluído!"}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {next ? `Conclua “${next.title}” e avance mais um passo na sua jornada.` : "Você chegou ao final deste livro. Continue explorando!"}
              </p>
              <Button variant="link" asChild className="mt-3 h-auto px-0 font-extrabold text-primary">
                <Link to="/aluno/progresso">Ver minhas conquistas <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <Link to="/aluno/progresso" className="student-progress-link flex items-center justify-between rounded-2xl border bg-card p-4 text-sm font-bold shadow-sm transition-colors hover:border-primary/40 sm:col-span-2 lg:col-span-1">
              <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-success/10 text-success"><Check className="h-4 w-4" /></span>Meu progresso e conquistas</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
}
