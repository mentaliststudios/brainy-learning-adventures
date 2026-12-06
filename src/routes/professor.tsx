import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Logo, ProgressRing } from "@/components/brainy/brand";
import { PageTitle, pageHead } from "@/components/brainy/shell";
import { RoleGuard, useSession } from "@/components/brainy/session";
import { Button } from "@/components/ui/button";
import { progressOf } from "@/lib/brainy/store";
import { bookPercent, currentBook, dayKey } from "@/lib/brainy/progress";
import {
  addComment,
  logout,
  overrideUnlock,
  resetLesson,
  setAttendance,
} from "@/lib/brainy/services";

export const Route = createFileRoute("/professor")({
  head: () => pageHead("Sala do professor"),
  component: () => (
    <RoleGuard role="teacher">
      <Teacher />
    </RoleGuard>
  ),
});

function Teacher() {
  const { state, teacher } = useSession();
  const [classId, setClassId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [comment, setComment] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [live, setLive] = useState(false);

  const classes = state.classes.filter((schoolClass) => schoolClass.teacherId === teacher?.id);
  const selectedClass = classes.find((schoolClass) => schoolClass.id === classId) ?? classes[0];
  const students = state.students.filter(
    (student) => student.classId === selectedClass?.id && student.active,
  );
  const student = state.students.find((item) => item.id === studentId);
  const progress = student ? progressOf(state, student.id) : null;
  const today = dayKey(new Date());
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  const weekStartKey = dayKey(weekStart);

  return (
    <>
      <header className="brainy-role-header sticky top-0 z-30 border-b bg-card/95 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden text-sm font-bold sm:inline">{teacher?.name}</span>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/" onClick={logout} aria-label="Sair da área do professor">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sair</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="brainy-panel-enter mx-auto max-w-6xl px-4 py-7 pb-24 sm:px-5 sm:py-8">
        <PageTitle
          title="Cada criança, seu próprio ritmo 🌻"
          subtitle="Acompanhe a turma e celebre cada avanço individual."
        />

        <div className="mb-6 flex flex-wrap gap-3">
          {classes.map((schoolClass) => (
            <Button
              key={schoolClass.id}
              type="button"
              variant={schoolClass.id === selectedClass?.id ? "default" : "outline"}
              aria-pressed={schoolClass.id === selectedClass?.id}
              onClick={() => {
                setClassId(schoolClass.id);
                setStudentId("");
              }}
            >
              {schoolClass.name} · {schoolClass.period}
            </Button>
          ))}
          <Button variant="secondary" onClick={() => setLive((value) => !value)}>
            {live ? "Visão de progresso" : "Sala ao vivo"}
          </Button>
        </div>

        {live && (
          <p className="mb-4 rounded-xl bg-teal/10 px-4 py-3 text-sm text-muted-foreground">
            Os indicadores de atividade ao vivo são simulados para esta apresentação.
          </p>
        )}

        {!student ? (
          students.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {students.map((item) => {
                const itemProgress = progressOf(state, item.id);
                const book = currentBook(
                  state.books,
                  state.lessons,
                  item.startBookId,
                  itemProgress,
                );
                const percent = book
                  ? bookPercent(state.lessons, book.id, itemProgress)
                  : 0;
                const hasRecentActivity = Object.entries(itemProgress.activity).some(
                  ([date, minutes]) => minutes > 0 && date >= weekStartKey && date <= today,
                );
                const status = hasRecentActivity
                  ? "Ativo nesta semana"
                  : Object.keys(itemProgress.completed).length > 0
                    ? "Sem atividade recente"
                    : "Começando";

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border bg-card p-5 shadow-soft"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-4xl" aria-hidden="true">
                        {item.avatar}
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-display text-xl font-bold">{item.name}</h2>
                        <p className="text-sm text-muted-foreground">
                          {book?.title ?? "Sem livro ativo"}
                        </p>
                      </div>
                    </div>

                    <div className="my-4 flex items-center gap-3">
                      <ProgressRing size={64} stroke={7} value={percent} />
                      <div>
                        <p className="text-sm font-bold">
                          {Object.keys(itemProgress.completed).length} lições concluídas
                        </p>
                        <span
                          className={`mt-1 inline-flex rounded-full px-2 py-1 text-xs font-bold ${
                            hasRecentActivity
                              ? "bg-teal/15 text-teal"
                              : "bg-sunny/20 text-foreground"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={state.attendance[today]?.[item.id] ?? false}
                          onChange={(event) =>
                            setAttendance(today, item.id, event.target.checked)
                          }
                        />
                        Presença
                      </label>
                      <Button variant="secondary" onClick={() => setStudentId(item.id)}>
                        Ver aluno
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border bg-card p-8 text-center shadow-soft">
              <span className="text-5xl" aria-hidden="true">
                🌱
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold">
                Esta turma ainda não tem alunos ativos
              </h2>
              <p className="mt-2 text-muted-foreground">
                Quando os alunos forem vinculados à turma, o acompanhamento aparecerá aqui.
              </p>
            </div>
          )
        ) : (
          <>
            <Button variant="ghost" onClick={() => setStudentId("")}>
              ← Voltar à turma
            </Button>
            <h2 className="my-5 font-display text-3xl font-bold">
              {student.avatar} {student.name}
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              <section>
                <h3 className="mb-4 font-display text-2xl font-bold">Histórico de lições</h3>
                {Object.entries(progress?.completed ?? {})
                  .sort(
                    ([, first], [, second]) =>
                      new Date(second.completedAt).getTime() -
                      new Date(first.completedAt).getTime(),
                  )
                  .map(([id, result]) => (
                    <article
                      key={id}
                      className="mb-3 rounded-2xl border bg-card p-4"
                    >
                      <h4 className="font-bold">
                        {state.lessons.find((lesson) => lesson.id === id)?.title ??
                          "Lição arquivada"}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {"⭐".repeat(result.stars)} · {result.accuracy}% ·{" "}
                        {Math.round(result.timeSec / 60)} min ·{" "}
                        {Object.values(result.stages).reduce(
                          (total, stage) => total + stage.attempts,
                          0,
                        )}{" "}
                        tentativas
                      </p>
                      <Button
                        variant="link"
                        onClick={() => {
                          if (window.confirm("Reiniciar esta lição?")) {
                            resetLesson(student.id, id);
                            toast.success("Lição reiniciada");
                          }
                        }}
                      >
                        Reiniciar lição
                      </Button>
                    </article>
                  ))}
                {Object.keys(progress?.completed ?? {}).length === 0 && (
                  <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">
                    As lições concluídas por este aluno aparecerão aqui.
                  </p>
                )}

                <h3 className="my-4 font-display text-xl font-bold">Gravações de voz 🎤</h3>
                {progress?.recordings.length ? (
                  progress.recordings.map((recording) => (
                    <div key={recording.id} className="mb-3 rounded-2xl border bg-card p-4">
                      <p className="mb-2 text-sm font-bold">
                        {state.lessons.find((lesson) => lesson.id === recording.lessonId)
                          ?.title ?? "Lição arquivada"}
                      </p>
                      <audio controls src={recording.dataUrl} className="w-full" />
                    </div>
                  ))
                ) : (
                  <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">
                    As gravações feitas pelo aluno aparecerão aqui.
                  </p>
                )}
              </section>

              <section>
                <h3 className="mb-4 font-display text-2xl font-bold">Apoiar o aluno</h3>
                <label className="block text-sm font-bold">
                  Liberar uma lição
                  <select
                    className="my-2 h-14 w-full rounded-xl border bg-card px-3"
                    value={lessonId}
                    onChange={(event) => setLessonId(event.target.value)}
                  >
                    <option value="">Selecione uma lição</option>
                    {state.lessons.map((lesson) => (
                      <option key={lesson.id} value={lesson.id}>
                        {state.books.find((book) => book.id === lesson.bookId)?.title} ·{" "}
                        {lesson.title}
                      </option>
                    ))}
                  </select>
                </label>
                <Button
                  disabled={!lessonId}
                  onClick={() => {
                    overrideUnlock(student.id, lessonId);
                    toast.success("Lição liberada pelo professor");
                  }}
                >
                  Liberar lição
                </Button>

                <form
                  className="mt-8"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!comment.trim() || !teacher) return;
                    addComment(student.id, teacher.id, comment.trim());
                    setComment("");
                    toast.success("Recado enviado");
                  }}
                >
                  <h3 className="mb-3 font-display text-xl font-bold">
                    Recado para a família
                  </h3>
                  <textarea
                    className="min-h-32 w-full rounded-xl border bg-card p-4"
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Compartilhe uma conquista ou orientação"
                    required
                  />
                  <Button className="mt-3">Enviar recado</Button>
                </form>

                {state.comments
                  .filter((item) => item.studentId === student.id)
                  .map((item) => (
                    <p key={item.id} className="mt-4 rounded-xl bg-secondary p-4 text-sm">
                      {item.text}
                    </p>
                  ))}
              </section>
            </div>
          </>
        )}
      </main>
    </>
  );
}
