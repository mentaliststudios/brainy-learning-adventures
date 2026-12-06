import { getState, progressOf, setState, uid } from "./store";
import { dayKey, emptyProgress } from "./progress";
import type { Book, BrainyState, Lesson, LessonResult, Parent, Progress, Role, SchoolClass, Session, Student, Teacher } from "./types";

function updateProgress(studentId: string, fn: (p: Progress) => Progress) {
  setState((s) => ({ ...s, progress: { ...s.progress, [studentId]: fn(progressOf(s, studentId)) } }));
}

// ---------- auth ----------
export function login(role: Role, username: string, password: string): Session | null {
  const s = getState();
  const u = username.trim().toLowerCase();
  const list: { id: string; username: string; password: string; active?: boolean }[] =
    role === "student" ? s.students : role === "parent" ? s.parents : role === "teacher" ? s.teachers : [{ id: "admin", username: "admin", password: "admin123" }];
  const hit = list.find((x) => x.username.toLowerCase() === u && x.password === password && x.active !== false);
  if (!hit) return null;
  const session = { role, userId: hit.id };
  setState((st) => ({ ...st, session }));
  return session;
}
export function demoLogin(role: Role): Session {
  const s = getState();
  const userId = role === "student" ? "s1" : role === "parent" ? "p1" : role === "teacher" ? "t1" : "admin";
  const session = { role, userId: (role === "student" ? s.students[0]?.id : userId) ?? userId };
  setState((st) => ({ ...st, session }));
  return session;
}
export function logout() { setState((s) => ({ ...s, session: null })); }

// ---------- student progress ----------
export function completeLesson(studentId: string, lessonId: string, result: LessonResult) {
  updateProgress(studentId, (p) => ({ ...p, completed: { ...p.completed, [lessonId]: result }, overrides: p.overrides.filter((o) => o !== lessonId) }));
  logMinutes(studentId, Math.max(1, Math.round(result.timeSec / 60)));
}
export function logMinutes(studentId: string, minutes: number) {
  const k = dayKey(new Date());
  updateProgress(studentId, (p) => ({ ...p, activity: { ...p.activity, [k]: (p.activity[k] ?? 0) + minutes } }));
}
export function saveRecording(studentId: string, lessonId: string, stageId: string, dataUrl: string) {
  updateProgress(studentId, (p) => ({ ...p, recordings: [{ id: uid("r"), lessonId, stageId, dataUrl, at: new Date().toISOString() }, ...p.recordings.filter((r) => r.stageId !== stageId)].slice(0, 12) }));
}
export function overrideUnlock(studentId: string, lessonId: string) {
  updateProgress(studentId, (p) => ({ ...p, overrides: [...new Set([...p.overrides, lessonId])] }));
}
export function resetLesson(studentId: string, lessonId: string) {
  updateProgress(studentId, (p) => { const c = { ...p.completed }; delete c[lessonId]; return { ...p, completed: c }; });
}
export function addComment(studentId: string, teacherId: string, text: string) {
  setState((s) => ({ ...s, comments: [{ id: uid("m"), studentId, teacherId, text, at: new Date().toISOString() }, ...s.comments] }));
}
export function setAttendance(date: string, studentId: string, present: boolean) {
  setState((s) => ({ ...s, attendance: { ...s.attendance, [date]: { ...(s.attendance[date] ?? {}), [studentId]: present } } }));
}

// ---------- admin: books & lessons ----------
export function saveBook(book: Omit<Book, "id" | "order"> & { id?: string }) {
  setState((s) => {
    if (book.id) return { ...s, books: s.books.map((b) => (b.id === book.id ? { ...b, ...book, id: b.id, order: b.order } : b)) };
    const order = Math.max(-1, ...s.books.map((b) => b.order)) + 1;
    return { ...s, books: [...s.books, { ...book, id: uid("b"), order }] };
  });
}
export function moveBook(id: string, dir: -1 | 1) {
  setState((s) => {
    const list = [...s.books].sort((a, b) => a.order - b.order);
    const i = list.findIndex((b) => b.id === id);
    const j = i + dir;
    const a = list[i]; const b = list[j];
    if (!a || !b) return s;
    list[i] = b; list[j] = a;
    return { ...s, books: list.map((x, k) => ({ ...x, order: k })) };
  });
}
export function saveLesson(lesson: Omit<Lesson, "id" | "order"> & { id?: string }) {
  setState((s) => {
    if (lesson.id) return { ...s, lessons: s.lessons.map((l) => (l.id === lesson.id ? { ...l, ...lesson, id: l.id, order: l.order } : l)) };
    const order = Math.max(-1, ...s.lessons.filter((l) => l.bookId === lesson.bookId).map((l) => l.order)) + 1;
    return { ...s, lessons: [...s.lessons, { ...lesson, id: uid("l"), order }] };
  });
}
export function moveLesson(id: string, dir: -1 | 1) {
  setState((s) => {
    const me = s.lessons.find((l) => l.id === id);
    if (!me) return s;
    const list = s.lessons.filter((l) => l.bookId === me.bookId).sort((a, b) => a.order - b.order);
    const i = list.findIndex((l) => l.id === id); const a = list[i]; const b = list[i + dir];
    if (!a || !b) return s;
    list[i] = b; list[i + dir] = a;
    const orders = new Map(list.map((l, k) => [l.id, k]));
    return { ...s, lessons: s.lessons.map((l) => (orders.has(l.id) ? { ...l, order: orders.get(l.id) ?? l.order } : l)) };
  });
}
export function deleteLesson(id: string) { setState((s) => ({ ...s, lessons: s.lessons.filter((l) => l.id !== id) })); }

// ---------- admin: people ----------
const slug = (n: string) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(" ")[0] ?? "aluno";
export function generateCredentials(name: string, s: BrainyState) {
  const base = slug(name);
  let n = s.students.length + 1;
  while (s.students.some((x) => x.username === `${base}.${n}`)) n++;
  return { username: `${base}.${n}`, password: `bry${Math.floor(1000 + Math.random() * 9000)}` };
}
export function saveStudent(st: Omit<Student, "id"> & { id?: string }) {
  setState((s) => {
    const id = st.id ?? uid("s");
    const students = st.id ? s.students.map((x) => (x.id === st.id ? { ...x, ...st, id } : x)) : [...s.students, { ...st, id }];
    const parents = s.parents.map((p) => ({ ...p, childIds: st.parentIds.includes(p.id) ? [...new Set([...p.childIds, id])] : p.childIds.filter((c) => c !== id) }));
    return { ...s, students, parents, progress: s.progress[id] ? s.progress : { ...s.progress, [id]: emptyProgress() } };
  });
}
export function saveParent(p: Omit<Parent, "id"> & { id?: string }) {
  setState((s) => {
    const id = p.id ?? uid("p");
    const parents = p.id ? s.parents.map((x) => (x.id === p.id ? { ...x, ...p, id } : x)) : [...s.parents, { ...p, id }];
    const students = s.students.map((c) => ({ ...c, parentIds: p.childIds.includes(c.id) ? [...new Set([...c.parentIds, id])] : c.parentIds.filter((x) => x !== id) }));
    return { ...s, parents, students };
  });
}
export function saveClass(c: Omit<SchoolClass, "id"> & { id?: string }, studentIds: string[]) {
  setState((s) => {
    const id = c.id ?? uid("c");
    const classes = c.id
      ? s.classes.map((x) => (x.id === c.id ? { ...x, ...c, id } : x))
      : [...s.classes, { ...c, id }];
    const selectedStudents = new Set(studentIds);
    const students = s.students.map((student) => {
      if (selectedStudents.has(student.id)) return { ...student, classId: id };
      if (student.classId === id) return { ...student, classId: "" };
      return student;
    });
    return { ...s, classes, students };
  });
}
export function saveTeacher(t: Omit<Teacher, "id"> & { id?: string }) {
  setState((s) => ({ ...s, teachers: t.id ? s.teachers.map((x) => (x.id === t.id ? { ...x, ...t, id: x.id } : x)) : [...s.teachers, { ...t, id: uid("t") }] }));
}
