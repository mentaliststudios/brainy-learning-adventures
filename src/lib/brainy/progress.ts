import type { Achievement, Book, Lesson, Progress } from "./types";

export const emptyProgress = (): Progress => ({ completed: {}, overrides: [], recordings: [], activity: {} });

export function activeBooks(books: Book[]): Book[] {
  return books.filter((b) => !b.archived).sort((a, b) => a.order - b.order);
}

export function bookLessons(lessons: Lesson[], bookId: string): Lesson[] {
  return lessons.filter((l) => l.bookId === bookId).sort((a, b) => a.order - b.order);
}

export function isBookComplete(lessons: Lesson[], bookId: string, p: Progress): boolean {
  const ls = bookLessons(lessons, bookId);
  return ls.length > 0 && ls.every((l) => p.completed[l.id]);
}

/** A book is open if it is at or before the enrollment book, or every lesson of the previous book is done. */
export function isBookUnlocked(books: Book[], lessons: Lesson[], startBookId: string, p: Progress, bookId: string): boolean {
  const list = activeBooks(books);
  const idx = list.findIndex((b) => b.id === bookId);
  if (idx < 0) return false;
  const startIdx = Math.max(0, list.findIndex((b) => b.id === startBookId));
  if (idx <= startIdx) return true;
  const prev = list[idx - 1];
  return !!prev && isBookUnlocked(books, lessons, startBookId, p, prev.id) && isBookComplete(lessons, prev.id, p);
}

/** Lessons open strictly in order; a teacher override opens a single lesson early. */
export function isLessonUnlocked(books: Book[], lessons: Lesson[], startBookId: string, p: Progress, lessonId: string): boolean {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return false;
  if (!isBookUnlocked(books, lessons, startBookId, p, lesson.bookId)) return false;
  if (p.overrides.includes(lessonId) || p.completed[lessonId]) return true;
  return bookLessons(lessons, lesson.bookId).filter((l) => l.order < lesson.order).every((l) => p.completed[l.id]);
}

export function currentBook(books: Book[], lessons: Lesson[], startBookId: string, p: Progress): Book | undefined {
  const open = activeBooks(books).filter((b) => isBookUnlocked(books, lessons, startBookId, p, b.id));
  const notDone = open.find((b) => !isBookComplete(lessons, b.id, p));
  return notDone ?? open[open.length - 1];
}

export function nextLesson(lessons: Lesson[], bookId: string, p: Progress): Lesson | undefined {
  return bookLessons(lessons, bookId).find((l) => !p.completed[l.id]);
}

export function bookPercent(lessons: Lesson[], bookId: string, p: Progress): number {
  const ls = bookLessons(lessons, bookId);
  if (!ls.length) return 0;
  return Math.round((ls.filter((l) => p.completed[l.id]).length / ls.length) * 100);
}

/** 3 stars with no mistakes, 2 with up to 2 mistakes, otherwise 1. */
export function starsFor(mistakes: number): number {
  if (mistakes <= 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}

export const dayKey = (d: Date) => d.toISOString().slice(0, 10);

export function streak(p: Progress, today = new Date()): number {
  let n = 0;
  const d = new Date(today);
  if (!p.activity[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (p.activity[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function totalStars(p: Progress): number {
  return Object.values(p.completed).reduce((s, r) => s + r.stars, 0);
}

export function totalMinutes(p: Progress): number {
  return Object.values(p.activity).reduce((s, m) => s + m, 0);
}

export function lessonsThisWeek(p: Progress, today = new Date()): number {
  const from = new Date(today); from.setDate(from.getDate() - 6);
  const f = dayKey(from);
  return Object.values(p.completed).filter((r) => r.completedAt.slice(0, 10) >= f).length;
}

export function achievements(books: Book[], lessons: Lesson[], p: Progress): Achievement[] {
  const done = Object.keys(p.completed).length;
  const perfect = Object.values(p.completed).filter((r) => r.stars === 3).length;
  const anyBook = activeBooks(books).some((b) => isBookComplete(lessons, b.id, p));
  return [
    { id: "first", title: "First step!", description: "Primeira lição concluída", emoji: "🌱", earned: done >= 1 },
    { id: "five", title: "5 lessons!", description: "5 lições concluídas", emoji: "🚀", earned: done >= 5 },
    { id: "ten", title: "10 lessons!", description: "10 lições concluídas", emoji: "🏆", earned: done >= 10 },
    { id: "streak", title: "Week streak", description: "5 dias seguidos estudando", emoji: "🔥", earned: streak(p) >= 5 },
    { id: "perfect", title: "Super star", description: "3 lições com 3 estrelas", emoji: "⭐", earned: perfect >= 3 },
    { id: "voice", title: "Great voice", description: "Gravou a própria voz", emoji: "🎤", earned: p.recordings.length > 0 },
    { id: "book", title: "Book master", description: "Terminou um livro inteiro", emoji: "📚", earned: anyBook },
  ];
}
