import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut, MessageCircle, PlayCircle } from "lucide-react";
import { LessonPlayer } from "@/components/brainy/lesson-player";
import { Logo } from "@/components/brainy/brand";
import { PageTitle, pageHead } from "@/components/brainy/shell";
import { ProgressDashboard } from "@/components/brainy/progress-dashboard";
import { RoleGuard, useSession } from "@/components/brainy/session";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/brainy/services";
import { progressOf } from "@/lib/brainy/store";

export const Route = createFileRoute("/responsavel")({
  head: () => pageHead("Acompanhar conquistas"),
  component: () => (
    <RoleGuard role="parent">
      <Parent />
    </RoleGuard>
  ),
});

function Parent() {
  const { state, parent } = useSession();
  const [selectedChildId, setSelectedChildId] = useState("");
  const [reviewLessonId, setReviewLessonId] = useState("");

  const children = state.students.filter((student) =>
    parent?.childIds.includes(student.id),
  );
  const student =
    children.find((child) => child.id === selectedChildId) ?? children[0];
  const lessonToReview = state.lessons.find((lesson) => lesson.id === reviewLessonId);
  const progress = student ? progressOf(state, student.id) : null;
  const completedLessons = progress
    ? Object.entries(progress.completed).sort(
        ([, first], [, second]) =>
          new Date(second.completedAt).getTime() -
          new Date(first.completedAt).getTime(),
      )
    : [];

  if (student && lessonToReview) {
    return (
      <LessonPlayer
        lesson={lessonToReview}
        studentId={student.id}
        review
        onExit={() => setReviewLessonId("")}
      />
    );
  }

  return (
    <>
      <header className="brainy-role-header sticky top-0 z-30 border-b bg-card/95 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden text-sm font-bold sm:inline">Área da família</span>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/" onClick={logout} aria-label="Sair da área da família">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sair</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="brainy-panel-enter mx-auto max-w-6xl px-4 py-7 pb-24 sm:px-5 sm:py-8">
        <PageTitle
          title={`Olá, ${parent?.name.split(" ")[0] ?? "família"}! 👋`}
          subtitle="Cada descoberta merece ser celebrada."
        />

        {children.length > 0 ? (
          <>
            <div className="mb-6 flex flex-wrap gap-3" aria-label="Selecionar aluno">
              {children.map((child) => (
                <Button
                  key={child.id}
                  type="button"
                  variant={child.id === student?.id ? "default" : "outline"}
                  aria-pressed={child.id === student?.id}
                  onClick={() => {
                    setSelectedChildId(child.id);
                    setReviewLessonId("");
                  }}
                >
                  {child.avatar} {child.name}
                </Button>
              ))}
            </div>

            {student && progress && (
              <>
                <ProgressDashboard state={state} student={student} adult />

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <section aria-labelledby="teacher-messages-title">
                    <h2
                      id="teacher-messages-title"
                      className="mb-4 flex items-center gap-2 font-display text-2xl font-bold"
                    >
                      <MessageCircle className="h-5 w-5 text-primary" />
                      Recados do professor
                    </h2>
                    {state.comments.filter((comment) => comment.studentId === student.id)
                      .length > 0 ? (
                      state.comments
                        .filter((comment) => comment.studentId === student.id)
                        .map((comment) => (
                          <article
                            key={comment.id}
                            className="mb-3 rounded-2xl bg-sunny/15 p-5"
                          >
                            <p>{comment.text}</p>
                            <p className="mt-3 text-xs font-bold text-muted-foreground">
                              {state.teachers.find(
                                (teacher) => teacher.id === comment.teacherId,
                              )?.name ?? "Equipe Brainy"}
                              {" · "}
                              {new Date(comment.at).toLocaleDateString("pt-BR")}
                            </p>
                          </article>
                        ))
                    ) : (
                      <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
                        Os recados e as conquistas compartilhadas pelo professor aparecerão aqui.
                      </p>
                    )}
                  </section>

                  <section aria-labelledby="home-review-title">
                    <h2
                      id="home-review-title"
                      className="mb-4 flex items-center gap-2 font-display text-2xl font-bold"
                    >
                      <PlayCircle className="h-5 w-5 text-primary" />
                      Rever em casa
                    </h2>
                    {completedLessons.length > 0 ? (
                      completedLessons.map(([lessonId, result]) => {
                        const lesson = state.lessons.find((item) => item.id === lessonId);
                        if (!lesson) return null;

                        return (
                          <div
                            key={lessonId}
                            className="mb-3 flex items-center gap-3 rounded-2xl border bg-card p-4"
                          >
                            <span className="text-3xl" aria-hidden="true">
                              {lesson.emoji}
                            </span>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-bold">{lesson.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {"⭐".repeat(result.stars)} · {result.accuracy}%
                              </p>
                            </div>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => setReviewLessonId(lessonId)}
                            >
                              Rever
                            </Button>
                          </div>
                        );
                      })
                    ) : (
                      <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
                        Quando {student.name.split(" ")[0]} concluir as primeiras lições,
                        elas ficarão disponíveis para rever aqui.
                      </p>
                    )}
                    <p className="mt-3 text-xs text-muted-foreground">
                      As revisões são apenas para praticar e não alteram o progresso.
                    </p>
                  </section>
                </div>
              </>
            )}
          </>
        ) : (
          <div className="rounded-3xl border bg-card p-8 text-center shadow-soft">
            <span className="text-5xl" aria-hidden="true">
              👪
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold">
              Ainda não há alunos vinculados
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
              Quando a equipe da escola vincular um aluno a esta família, o progresso
              aparecerá nesta área.
            </p>
          </div>
        )}
      </main>
    </>
  );
}
