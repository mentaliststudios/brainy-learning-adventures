import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Flame, Lock, Star } from "lucide-react";
import { BookCover, BOOK_STYLE, ProgressRing, StatCard } from "@/components/brainy/brand";
import { useSession } from "@/components/brainy/session";
import { StudentHeader, pageHead } from "@/components/brainy/shell";
import { Button } from "@/components/ui/button";
import {
  activeBooks,
  bookLessons,
  bookPercent,
  currentBook,
  isBookUnlocked,
  nextLesson,
  streak,
  totalStars,
} from "@/lib/brainy/progress";
import { progressOf } from "@/lib/brainy/store";

export const Route = createFileRoute("/aluno/")({
  head: () => pageHead("My books"),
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

  return (
    <>
      <StudentHeader />
      <main className="mx-auto max-w-6xl px-4 py-7 pb-24 sm:px-5 sm:py-8">
        <div className="mb-7 flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-sunny/20 text-4xl">
            {student.avatar}
          </span>
          <div>
            <p className="text-sm font-bold text-muted-foreground">Ready for a new adventure?</p>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
              Hello, {student.name.split(" ")[0]}! 👋
            </h1>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <section>
            {book ? (
              <div
                className={`relative grid gap-5 overflow-hidden rounded-3xl p-5 sm:p-6 md:grid-cols-[160px_1fr] ${BOOK_STYLE[book.color].soft}`}
              >
                <BookCover book={book} className="mx-auto w-36 sm:w-40" />
                <div className="flex flex-col justify-center">
                  <span className="mb-2 text-sm font-extrabold uppercase text-teal">
                    Your adventure
                  </span>
                  <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                    {book.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    {next ? `Next up: ${next.title}` : "Book complete! You did it! 🎉"}
                  </p>

                  <div className="my-5 flex items-center gap-4">
                    <ProgressRing
                      value={bookPercent(state.lessons, book.id, progress)}
                      size={64}
                      stroke={7}
                      color={BOOK_STYLE[book.color].stroke}
                    />
                    <span className="text-sm font-bold">
                      {completedCount} / {lessons.length} lessons
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {next ? (
                      <Button asChild size="lg">
                        <Link to="/aluno/licao/$lessonId" params={{ lessonId: next.id }}>
                          Continue lesson <ArrowRight />
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild size="lg">
                        <Link to="/aluno/livro/$bookId" params={{ bookId: book.id }}>
                          Review this book <BookOpen />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" size="lg">
                      <Link to="/aluno/livro/$bookId" params={{ bookId: book.id }}>
                        View book
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border bg-card p-8 text-center shadow-soft">
                <BookOpen className="mx-auto h-12 w-12 text-primary" />
                <h2 className="mt-4 font-display text-2xl font-extrabold">
                  Your adventure is getting ready!
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Your teacher will let you know when your first book is available.
                </p>
              </div>
            )}

            <h2 className="mb-4 mt-8 font-display text-2xl font-extrabold">My books 📚</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {activeBooks(state.books).map((item) => {
                const unlocked = isBookUnlocked(
                  state.books,
                  state.lessons,
                  student.startBookId,
                  progress,
                  item.id,
                );
                return (
                  <div key={item.id}>
                    <Button
                      variant="ghost"
                      asChild
                      disabled={!unlocked}
                      className="h-auto w-full p-0"
                    >
                      {unlocked ? (
                        <Link
                          to="/aluno/livro/$bookId"
                          params={{ bookId: item.id }}
                          aria-label={`Open ${item.title}`}
                          className="block"
                        >
                          <BookCover book={item} className="w-full" />
                        </Link>
                      ) : (
                        <div>
                          <BookCover book={item} locked className="w-full" />
                        </div>
                      )}
                    </Button>
                    <div className="mt-3 flex items-center justify-between gap-2 text-sm font-bold">
                      <span>{item.title}</span>
                      {unlocked ? (
                        <span className={BOOK_STYLE[item.color].text}>
                          {bookPercent(state.lessons, item.id, progress)}%
                        </span>
                      ) : (
                        <Lock className="h-4 w-4 shrink-0" aria-label="Locked" />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {unlocked ? "Keep exploring!" : "Finish the previous book"}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <aside className="space-y-4">
            <StatCard
              icon={<Flame className="text-coral" />}
              value={`${streak(progress)} days`}
              label="My streak"
              tone="bg-coral/15"
            />
            <StatCard
              icon={<Star className="text-sunny" />}
              value={totalStars(progress)}
              label="My stars"
              tone="bg-sunny/20"
            />
            <div className="rounded-2xl bg-sunny/15 p-5">
              <p className="text-4xl" aria-hidden="true">
                {next ? "🎯" : "🏆"}
              </p>
              <h3 className="mt-3 font-display text-xl font-extrabold">
                {next ? "Next goal" : "Amazing work!"}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {next
                  ? `Complete “${next.title}” and discover something new.`
                  : "You finished every lesson in this book. Keep celebrating!"}
              </p>
              <Button variant="link" asChild className="mt-2 px-0">
                <Link to="/aluno/progresso">
                  My achievements <ArrowRight />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
