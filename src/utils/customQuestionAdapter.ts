import type { Question, TeacherCustomQuestion } from '../types/game';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function convertCustomQuestionsToQuiz(
  customQuestions: TeacherCustomQuestion[],
  teacherName?: string
): Question[] {
  return customQuestions.map((cq, idx) => {
    const safeCorrect =
      cq.correctIndex >= 0 && cq.correctIndex <= 3 ? cq.correctIndex : 0;
    const correctLetter = LETTERS[safeCorrect];
    const correctOptionText = cq.options[safeCorrect] ?? '';

    return {
      id: `custom_${cq.id || idx + 1}_${idx}`,
      text: cq.question.trim(),
      num1: idx + 1,
      operator: '+',
      num2: 0,
      answer: safeCorrect,
      options: [0, 1, 2, 3],
      optionLabels: {
        0: cq.options[0],
        1: cq.options[1],
        2: cq.options[2],
        3: cq.options[3],
      },
      adaptiveTier: 2,
      storyContext: teacherName
        ? `Soal buatan ${teacherName}`
        : 'Soal khusus dari Guru',
      hint:
        cq.hint?.trim() ||
        'Baca soal dengan teliti, tandai informasi pentingnya, lalu periksa hitungannya!',
      explanation:
        cq.explanation?.trim() ||
        `Jawaban yang benar adalah ${correctLetter} (${correctOptionText}).`,
    };
  });
}

function parseAnswerKeyToken(token: string): 0 | 1 | 2 | 3 | null {
  const normalized = token.trim().toUpperCase();
  if (normalized === 'A' || normalized === '1') return 0;
  if (normalized === 'B' || normalized === '2') return 1;
  if (normalized === 'C' || normalized === '3') return 2;
  if (normalized === 'D' || normalized === '4') return 3;
  return null;
}

export function parseBulkCustomQuestions(rawText: string): {
  questions: TeacherCustomQuestion[];
  skippedLines: number;
} {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const questions: TeacherCustomQuestion[] = [];
  let skippedLines = 0;

  lines.forEach((line, idx) => {
    const parts = line.split('|').map((p) => p.trim());
    if (parts.length < 6) {
      skippedLines++;
      return;
    }

    const question = parts[0].slice(0, 280);
    const optA = parts[1].slice(0, 100);
    const optB = parts[2].slice(0, 100);
    const optC = parts[3].slice(0, 100);
    const optD = parts[4].slice(0, 100);
    const key = parseAnswerKeyToken(parts[5]);
    const explanation = parts[6]?.trim().slice(0, 280);

    if (!question || !optA || !optB || !optC || !optD || key === null) {
      skippedLines++;
      return;
    }

    const distinctCheck = new Set([
      optA.toLowerCase(),
      optB.toLowerCase(),
      optC.toLowerCase(),
      optD.toLowerCase(),
    ]);
    if (distinctCheck.size !== 4) {
      skippedLines++;
      return;
    }

    questions.push({
      id: `bulk_${Date.now()}_${idx}`,
      question,
      options: [optA, optB, optC, optD],
      correctIndex: key,
      explanation: explanation || undefined,
    });
  });

  return { questions, skippedLines };
}
