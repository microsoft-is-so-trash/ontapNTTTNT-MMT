import type { Attempt, Question, Score } from './types';
import { isCorrect } from './answer';

/** Điểm thang 10 = 10 × đúng / tổng, làm tròn 1 chữ số (khớp cách tính của onthiptit). */
export function scoreOutOf10(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((100 * correct) / total) / 10;
}

const isBlank = (a: Attempt['answers'][string] | undefined) => a === undefined || (Array.isArray(a) && a.length === 0);

export function scoreAttempt(attempt: Pick<Attempt, 'questionIds' | 'answers'>, byId: Map<string, Question>): Score {
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  for (const id of attempt.questionIds) {
    const chosen = attempt.answers[id];
    if (isBlank(chosen)) blank++;
    else if (isCorrect(byId.get(id), chosen)) correct++;
    else wrong++;
  }
  const total = attempt.questionIds.length;
  return { total, correct, wrong, blank, score: scoreOutOf10(correct, total) };
}

/** Các câu sai hoặc bỏ trống — dùng cho "Ôn lại câu sai". */
export function wrongOrBlankIds(attempt: Pick<Attempt, 'questionIds' | 'answers'>, byId: Map<string, Question>): string[] {
  return attempt.questionIds.filter((id) => !isCorrect(byId.get(id), attempt.answers[id]));
}
