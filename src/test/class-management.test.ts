import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createSeed } from "@/lib/brainy/seed";
import { saveClass } from "@/lib/brainy/services";
import { getState, setState } from "@/lib/brainy/store";

describe("class membership", () => {
  beforeEach(() => {
    setState(() => createSeed());
  });

  afterEach(() => {
    setState(() => createSeed());
  });

  it("adds selected students and unassigns students removed from the class", () => {
    const schoolClass = getState().classes.find((item) => item.id === "c1");
    expect(schoolClass).toBeDefined();
    if (!schoolClass) return;

    saveClass(schoolClass, ["s1", "s7"]);

    const students = getState().students;
    expect(students.find((student) => student.id === "s1")?.classId).toBe("c1");
    expect(students.find((student) => student.id === "s2")?.classId).toBe("");
    expect(students.find((student) => student.id === "s7")?.classId).toBe("c1");
  });
});
