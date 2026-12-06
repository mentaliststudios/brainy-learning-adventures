import type { Stage } from "./types";

const STAGE_LABELS: Record<Stage["type"], string> = {
  audio: "Áudio",
  flashcards: "Flashcards",
  match: "Associação",
  speaking: "Fala",
  quiz: "Quiz",
  video: "Vídeo",
};

export function validateStages(stages: Stage[]): string | null {
  for (const [index, stage] of stages.entries()) {
    const label = `Etapa ${index + 1} · ${STAGE_LABELS[stage.type]}`;

    if (!stage.title.trim()) return `${label}: informe um título.`;

    if (
      (stage.type === "audio" || stage.type === "video") &&
      !stage.text?.trim() &&
      !stage.mediaUrl
    ) {
      return `${label}: adicione um texto ou arquivo de mídia.`;
    }

    if (stage.type === "speaking" && !stage.text?.trim()) {
      return `${label}: informe a frase que o aluno deverá repetir.`;
    }

    if (stage.type === "flashcards" || stage.type === "match") {
      if ((stage.items ?? []).length < 2) {
        return `${label}: adicione pelo menos duas palavras.`;
      }

      if (stage.items?.some((item) => !item.word.trim())) {
        return `${label}: todas as palavras precisam estar preenchidas.`;
      }
    }

    if (stage.type === "quiz") {
      if (!stage.questions?.length) {
        return `${label}: adicione pelo menos uma pergunta.`;
      }

      for (const [questionIndex, question] of stage.questions.entries()) {
        const questionLabel = `pergunta ${questionIndex + 1}`;

        if (!question.prompt.trim()) {
          return `${label}: preencha a ${questionLabel}.`;
        }

        if (question.options.length < 2) {
          return `${label}: a ${questionLabel} precisa de pelo menos duas respostas.`;
        }

        if (question.options.some((option) => !option.word.trim())) {
          return `${label}: preencha todas as opções da ${questionLabel}.`;
        }

        if (question.answer < 0 || question.answer >= question.options.length) {
          return `${label}: selecione a resposta correta da ${questionLabel}.`;
        }
      }
    }
  }

  return null;
}
