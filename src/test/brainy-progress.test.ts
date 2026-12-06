import { describe, expect, it } from "vitest";
import { createSeed } from "@/lib/brainy/seed";
import {
  bookLessons,
  currentBook,
  emptyProgress,
  isBookUnlocked,
  isLessonUnlocked,
  nextLesson,
  starsFor,
} from "@/lib/brainy/progress";

describe("Brainy sequential learning", () => {
  it("has the expected demo books, students, teachers, classes and parents", () => {
    const seed = createSeed();

    expect([
      seed.books.length,
      seed.students.length,
      seed.teachers.length,
      seed.classes.length,
      seed.parents.length,
    ]).toEqual([3, 12, 3, 2, 6]);
  });

  it("requires all previous lessons before unlocking the next lesson or book", () => {
    const seed = createSeed();
    const progress = emptyProgress();

    expect(
      isLessonUnlocked(seed.books, seed.lessons, "starter", progress, "starter-l0"),
    ).toBe(true);
    expect(
      isLessonUnlocked(seed.books, seed.lessons, "starter", progress, "starter-l1"),
    ).toBe(false);
    expect(isBookUnlocked(seed.books, seed.lessons, "starter", progress, "b1")).toBe(false);

    for (const lesson of bookLessons(seed.lessons, "starter")) {
      progress.completed[lesson.id] = {
        stars: 3,
        accuracy: 100,
        timeSec: 100,
        completedAt: "2026-12-05",
        stages: {},
      };
    }

    expect(isBookUnlocked(seed.books, seed.lessons, "starter", progress, "b1")).toBe(true);
    expect(isLessonUnlocked(seed.books, seed.lessons, "starter", progress, "b1-l0")).toBe(true);
    expect(isLessonUnlocked(seed.books, seed.lessons, "starter", progress, "b1-l1")).toBe(false);
  });

  it("shows the next available lesson and moves to the next book after completion", () => {
    const seed = createSeed();
    const progress = emptyProgress();

    expect(currentBook(seed.books, seed.lessons, "starter", progress)?.id).toBe("starter");
    expect(nextLesson(seed.lessons, "starter", progress)?.id).toBe("starter-l0");

    for (const lesson of bookLessons(seed.lessons, "starter")) {
      progress.completed[lesson.id] = {
        stars: 3,
        accuracy: 100,
        timeSec: 100,
        completedAt: "2026-12-05",
        stages: {},
      };
    }

    expect(currentBook(seed.books, seed.lessons, "starter", progress)?.id).toBe("b1");
    expect(nextLesson(seed.lessons, "b1", progress)?.id).toBe("b1-l0");
  });

  it("allows a teacher to override a locked lesson", () => {
    const seed = createSeed();
    const progress = emptyProgress();
    progress.overrides = ["starter-l5"];

    expect(
      isLessonUnlocked(seed.books, seed.lessons, "starter", progress, "starter-l5"),
    ).toBe(true);
  });

  it("returns one to three stars based on accuracy", () => {
    expect(starsFor(0)).toBe(3);
    expect(starsFor(2)).toBe(2);
    expect(starsFor(3)).toBe(1);
  });
});
