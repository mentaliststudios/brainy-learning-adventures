import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Lock, Play, Star } from "lucide-react";
import { StudentHeader, pageHead } from "@/components/brainy/shell";
import { BOOK_STYLE, ProgressRing } from "@/components/brainy/brand";
import { Button } from "@/components/ui/button";
import { useSession } from "@/components/brainy/session";
import { progressOf } from "@/lib/brainy/store";
import {
  bookLessons,
  bookPercent,
  isBookUnlocked,
  isLessonUnlocked,
} from "@/lib/brainy/progress";

export const Route = createFileRoute("/aluno/livro/$bookId")({
  head: () => pageHead("Book adventure"),
  component: BookPage,
});

function BackToBooks() {
  return (
    <Button asChild variant="ghost">
      <Link to="/aluno">
        <ArrowLeft /> My books
      </Link>
    </Button>
  );
}

function BookPage() {
  const { bookId } = Route.useParams();
  const { state, student } = useSession();
  const book = state.books.find((item) => item.id === bookId);

  if (!student) return null;

  if (!book) {
    return (
      <>
        <StudentHeader />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5">
          <BackToBooks />
          <div className="mt-6 rounded-3xl border bg-card p-8 text-center">
            <span className="text-5xl" aria-hidden="true">
              📚
            </span>
            <h1 className="mt-4 font-display text-2xl font-extrabold">
              Book not found
            </h1>
            <p className="mt-2 text-muted-foreground">
              Let's go back and choose another adventure.
            </p>
          </div>
        </main>
      </>
    );
  }

  const progress = progressOf(state, student.id);
  const unlocked = isBookUnlocked(
    state.books,
    state.lessons,
    student.startBookId,
    progress,
    book.id,
  );

  if (!unlocked) {
    return (
      <>
        <StudentHeader />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5">
          <BackToBooks />
          <div className="mt-6 rounded-3xl border bg-card p-8 text-center shadow-soft">
            <Lock className="mx-auto h-12 w-12 text-muted-foreground" />
            <h1 className="mt-4 font-display text-2xl font-extrabold">
              This adventure is locked!
            </h1>
            <p className="mt-2 text-muted-foreground">
              Finish the previous book to unlock this one.
            </p>
            <Button asChild className="mt-5">
              <Link to="/aluno">Back to my books</Link>
            </Button>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <StudentHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 pb-24 sm:px-5">
        <BackToBooks />
        <div
          className={`my-6 flex items-center justify-between gap-4 rounded-3xl p-5 sm:p-6 ${BOOK_STYLE[book.color].soft}`}
        >
          <div className="min-w-0">
            <span className="text-5xl" aria-hidden="true">
              {book.emoji}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              {book.title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              A little step, a big discovery!
            </p>
          </div>
          <ProgressRing
            value={bookPercent(state.lessons, book.id, progress)}
            color={BOOK_STYLE[book.color].stroke}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {bookLessons(state.lessons, book.id).map((lesson) => {
            const result = progress.completed[lesson.id];
            const lessonUnlocked = isLessonUnlocked(
              state.books,
              state.lessons,
              student.startBookId,
              progress,
              lesson.id,
            );

            return (
              <article
                key={lesson.id}
                className={`relative rounded-2xl border-2 bg-card p-4 shadow-soft sm:p-5 ${
                  result
                    ? "border-success"
                    : lessonUnlocked
                      ? "border-primary"
                      : "border-border opacity-60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-5xl" aria-hidden="true">
                    {lesson.emoji}
                  </span>
                  {result ? (
                    <Check className="text-success" aria-label="Completed" />
                  ) : lessonUnlocked ? (
                    <Play className="text-primary" aria-label="Available" />
                  ) : (
                    <Lock aria-label="Locked" />
                  )}
                </div>
                <h2 className="mt-4 font-display text-xl font-bold">
                  {lesson.title}
                </h2>
                <p className="my-2 text-sm text-muted-foreground">
                  {lesson.stages.length} steps ·{" "}
                  {result ? "Completed!" : lessonUnlocked ? "Your turn!" : "Locked"}
                </p>

                {result && (
                  <div className="mb-2 flex text-sunny" aria-label={`${result.stars} stars`}>
                    {Array.from({ length: result.stars }, (_, index) => (
                      <Star key={index} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                )}

                {lessonUnlocked ? (
                  <Button
                    asChild
                    variant={result ? "secondary" : "default"}
                    className="w-full"
                  >
                    <Link
                      to="/aluno/licao/$lessonId"
                      params={{ lessonId: lesson.id }}
                    >
                      {result ? "Play again" : "Start"} <Play />
                    </Link>
                  </Button>
                ) : (
                  <Button disabled className="w-full" variant="secondary">
                    <Lock /> Locked
                  </Button>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
