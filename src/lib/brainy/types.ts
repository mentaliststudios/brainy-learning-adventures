export type BookColor = "coral" | "sunny" | "teal" | "grape" | "sky" | "leaf";
export type StageType = "audio" | "flashcards" | "match" | "speaking" | "quiz" | "video";
export type Role = "student" | "parent" | "teacher" | "admin";

export interface Item { word: string; emoji: string; image?: string }
export interface Question { prompt: string; options: Item[]; answer: number; hint: string }

export interface Stage {
  id: string;
  type: StageType;
  title: string;
  text?: string;
  items?: Item[];
  questions?: Question[];
  mediaUrl?: string;
}

export interface Book {
  id: string;
  title: string;
  order: number;
  color: BookColor;
  emoji: string;
  description: string;
  level: string;
  coverImage?: string;
  archived: boolean;
}

export interface Lesson {
  id: string;
  bookId: string;
  order: number;
  title: string;
  kind: "welcome" | "lesson" | "review";
  emoji: string;
  stages: Stage[];
}

export interface Student {
  id: string;
  name: string;
  birthDate: string;
  classId: string;
  avatar: string;
  username: string;
  password: string;
  startBookId: string;
  parentIds: string[];
  active: boolean;
}

export interface Parent { id: string; name: string; email: string; username: string; password: string; childIds: string[] }
export interface Teacher { id: string; name: string; username: string; password: string; avatar: string }
export interface SchoolClass { id: string; name: string; teacherId: string; period: string }

export interface StageLog { plays: number; attempts: number; timeSec: number }
export interface LessonResult {
  stars: number;
  accuracy: number;
  timeSec: number;
  completedAt: string;
  stages: Record<string, StageLog>;
}
export interface Recording { id: string; lessonId: string; stageId: string; dataUrl: string; at: string }
export interface Progress {
  completed: Record<string, LessonResult>;
  overrides: string[];
  recordings: Recording[];
  activity: Record<string, number>; // yyyy-mm-dd -> minutes
}
export interface Comment { id: string; studentId: string; teacherId: string; text: string; at: string }
export interface Achievement { id: string; title: string; description: string; emoji: string; earned: boolean }

export interface Session { role: Role; userId: string }

export interface BrainyState {
  version: number;
  books: Book[];
  lessons: Lesson[];
  students: Student[];
  parents: Parent[];
  teachers: Teacher[];
  classes: SchoolClass[];
  progress: Record<string, Progress>;
  comments: Comment[];
  attendance: Record<string, Record<string, boolean>>;
  session: Session | null;
}
