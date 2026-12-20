import type { Answer, Question } from './types';

export const isMulti = (q: Question): boolean => Array.isArray(q.answer);

/** Các index phương án đúng. Phương án trùng chữ với đáp án (lỗi của đề gốc) cũng tính là đúng. */
export function correctIndexes(q: Question): number[] {
  if (Array.isArray(q.answer)) return [...q.answer].sort((a, b) => a - b);
  const text = q.options[q.answer];
  return q.options.flatMap((o, i) => (i === q.answer || o === text ? [i] : []));
}

export const isRightOption = (q: Question, i: number): boolean => correctIndexes(q).includes(i);

/** Câu một đáp án: chọn một phương án đúng. Câu nhiều đáp án: chọn đúng và đủ, không thừa. */
export function isCorrect(q: Question | undefined, chosen: Answer | undefined): boolean {
  if (!q || chosen === undefined) return false;
  if (!Array.isArray(q.answer)) return typeof chosen === 'number' && isRightOption(q, chosen);
  const picked = [...new Set(Array.isArray(chosen) ? chosen : [chosen])].sort((a, b) => a - b);
  const right = correctIndexes(q);
  return picked.length === right.length && picked.every((x, i) => x === right[i]);
}

export const toggle = (list: readonly number[], x: number): number[] =>
  list.includes(x) ? list.filter((y) => y !== x) : [...list, x].sort((a, b) => a - b);

export const chosenList = (a: Answer | undefined): number[] => (a === undefined ? [] : Array.isArray(a) ? a : [a]);

/** Chọn xong là chấm và khoá câu: luyện tập, hoặc thi thử bật "hiện đáp án ngay". */
export const showsAnswerNow = (a: { mode: string; instant?: boolean }): boolean => a.mode === 'practice' || a.instant === true;
