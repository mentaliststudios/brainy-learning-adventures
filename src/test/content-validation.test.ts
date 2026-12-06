import { describe, expect, it } from "vitest";
import { buildStages } from "@/lib/brainy/content";
import { validateStages } from "@/lib/brainy/validation";
import type { Stage } from "@/lib/brainy/types";

describe("lesson content validation", () => {
  it("accepts the built-in lesson templates", () => {
    expect(validateStages(buildStages("animals", "lesson-demo"))).toBeNull();
    expect(validateStages(buildStages("colors", "lesson-colors"))).toBeNull();
  });

  it("requires text or media for audio and video stages", () => {
    const stage: Stage = {
      id: "audio-empty",
      type: "audio",
      title: "Introduction",
    };

    expect(validateStages([stage])).toContain("texto ou arquivo de mídia");
  });

  it("requires a prompt for speaking activities", () => {
    const stage: Stage = {
      id: "speaking-empty",
      type: "speaking",
      title: "Repeat",
    };

    expect(validateStages([stage])).toContain("frase que o aluno deverá repetir");
  });

  it("requires at least two words for flashcards and matching", () => {
    const stage: Stage = {
      id: "match-one",
      type: "match",
      title: "Match",
      items: [{ word: "Dog", emoji: "🐶" }],
    };

    expect(validateStages([stage])).toContain("pelo menos duas palavras");
  });

  it("requires questions and a valid answer for quizzes", () => {
    const emptyQuiz: Stage = {
      id: "quiz-empty",
      type: "quiz",
      title: "Quiz",
      questions: [],
    };
    const invalidAnswer: Stage = {
      id: "quiz-answer",
      type: "quiz",
      title: "Quiz",
      questions: [
        {
          prompt: "Where is the dog?",
          options: [
            { word: "Dog", emoji: "🐶" },
            { word: "Cat", emoji: "🐱" },
          ],
          answer: 3,
          hint: "Look for the dog.",
        },
      ],
    };

    expect(validateStages([emptyQuiz])).toContain("pelo menos uma pergunta");
    expect(validateStages([invalidAnswer])).toContain("resposta correta");
  });

  it("rejects stages without a title", () => {
    const stage: Stage = {
      id: "untitled",
      type: "audio",
      title: " ",
      text: "Hello!",
    };

    expect(validateStages([stage])).toContain("informe um título");
  });
});
