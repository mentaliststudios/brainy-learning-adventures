import { BOOK_PLAN, seedLessons } from "./content";
import { dayKey, emptyProgress, bookLessons } from "./progress";
import type { BrainyState, Progress, Student } from "./types";

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

const STUDENTS: [string, string, string, string, number][] = [
  // name, avatar, class, start book, lessons completed in the start book
  ["Lucas Almeida", "🦁", "c1", "starter", 5],
  ["Sofia Ribeiro", "🦄", "c1", "starter", 2],
  ["Miguel Santos", "🐯", "c1", "b1", 3],
  ["Helena Costa", "🐼", "c1", "starter", 8],
  ["Arthur Lima", "🐸", "c1", "b1", 6],
  ["Alice Ferreira", "🦋", "c1", "starter", 0],
  ["Davi Oliveira", "🐙", "c2", "b1", 4],
  ["Laura Martins", "🐰", "c2", "b2", 2],
  ["Gabriel Rocha", "🦊", "c2", "b2", 5],
  ["Valentina Souza", "🐨", "c2", "b1", 1],
  ["Bernardo Dias", "🐳", "c2", "b2", 0],
  ["Manuela Gomes", "🐝", "c2", "b1", 7],
];

export function createSeed(now = new Date()): BrainyState {
  const lessons = seedLessons();
  const r = rng(7);
  const books = BOOK_PLAN.map((b, i) => ({ id: b.id, title: b.title, order: i, color: b.color, emoji: b.emoji, description: b.description, level: b.level, archived: false }));
  const parents = [
    { id: "p1", name: "Fernanda Almeida", email: "fernanda@email.com", username: "fernanda", password: "brainy123", childIds: ["s1", "s4"] },
    { id: "p2", name: "Ricardo Ribeiro", email: "ricardo@email.com", username: "ricardo", password: "brainy123", childIds: ["s2"] },
    { id: "p3", name: "Patrícia Santos", email: "patricia@email.com", username: "patricia", password: "brainy123", childIds: ["s3", "s5"] },
    { id: "p4", name: "Juliana Oliveira", email: "juliana@email.com", username: "juliana", password: "brainy123", childIds: ["s7", "s8"] },
    { id: "p5", name: "Marcelo Rocha", email: "marcelo@email.com", username: "marcelo", password: "brainy123", childIds: ["s9", "s10", "s11"] },
    { id: "p6", name: "Camila Gomes", email: "camila@email.com", username: "camila", password: "brainy123", childIds: ["s6", "s12"] },
  ];
  const students: Student[] = STUDENTS.map(([name, avatar, classId, startBookId], i) => {
    const id = `s${i + 1}`;
    const first = (name.split(" ")[0] ?? "aluno").toLowerCase();
    return { id, name, avatar, classId, startBookId, birthDate: `${2015 + (i % 6)}-0${(i % 9) + 1}-1${i % 9}`, username: `${first}.${i + 1}`, password: `bry${1000 + i * 37}`, parentIds: parents.filter((p) => p.childIds.includes(id)).map((p) => p.id), active: true };
  });
  const progress: Record<string, Progress> = {};
  STUDENTS.forEach(([, , , startBookId, count], i) => {
    const p = emptyProgress();
    const ls = bookLessons(lessons, startBookId).slice(0, count);
    ls.forEach((l, j) => {
      const d = new Date(now); d.setDate(d.getDate() - (count - j) * 2 + (j === count - 1 ? 1 : 0));
      const stars = r() > 0.7 ? 2 : r() > 0.9 ? 1 : 3;
      p.completed[l.id] = {
        stars, accuracy: stars === 3 ? 100 : stars === 2 ? 85 : 65, timeSec: 600 + Math.round(r() * 600), completedAt: d.toISOString(),
        stages: Object.fromEntries(l.stages.map((s) => [s.id, { plays: 1 + Math.round(r()), attempts: 1 + Math.round(r() * 2), timeSec: 60 + Math.round(r() * 120) }])),
      };
    });
    const days = i % 3 === 0 ? 6 : i % 3 === 1 ? 3 : 1;
    for (let k = 0; k < 21; k++) {
      const d = new Date(now); d.setDate(d.getDate() - k);
      if (k < days || r() > 0.55) p.activity[dayKey(d)] = 10 + Math.round(r() * 25);
    }
    if (count === 0) p.activity = {};
    progress[`s${i + 1}`] = p;
  });
  const at = (days: number) => { const d = new Date(now); d.setDate(d.getDate() - days); return d.toISOString(); };
  return {
    version: 1,
    books,
    lessons,
    students,
    parents,
    teachers: [
      { id: "t1", name: "Teacher Mariana", username: "mariana", password: "brainy123", avatar: "👩‍🏫" },
      { id: "t2", name: "Teacher Rafael", username: "rafael", password: "brainy123", avatar: "👨‍🏫" },
      { id: "t3", name: "Teacher Beatriz", username: "beatriz", password: "brainy123", avatar: "🧑‍🏫" },
    ],
    classes: [
      { id: "c1", name: "Turma Sunflower", teacherId: "t1", period: "Manhã" },
      { id: "c2", name: "Turma Rainbow", teacherId: "t2", period: "Tarde" },
    ],
    progress,
    comments: [
      { id: "m1", studentId: "s1", teacherId: "t1", text: "Lucas está pronunciando muito bem as cores! Vale praticar os números em casa.", at: at(2) },
      { id: "m2", studentId: "s4", teacherId: "t1", text: "Helena terminou o Brainy Starter com excelência. Parabéns!", at: at(1) },
      { id: "m3", studentId: "s2", teacherId: "t1", text: "Sofia está mais confiante para falar. Incentive as gravações de voz.", at: at(4) },
      { id: "m4", studentId: "s7", teacherId: "t2", text: "Davi participa bastante na aula. Ótimo progresso com o vocabulário de roupas.", at: at(3) },
      { id: "m5", studentId: "s9", teacherId: "t2", text: "Gabriel é um dos mais adiantados da turma. Continue assim!", at: at(1) },
    ],
    attendance: {},
    session: null,
  };
}
