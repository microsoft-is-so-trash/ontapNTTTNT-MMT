// Sinh 10 đề thi thử cố định (seed cố định → chạy lại ra đúng các đề cũ nếu kho không đổi).
// Chạy: npm run gen:exams
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildExam, rng } from '../src/lib/exam-builder.ts';
import type { FixedExam, Question } from '../src/lib/types.ts';

const CONTENT = join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'triet');
const bank: Question[] = [1, 2, 3].flatMap((c) => JSON.parse(readFileSync(join(CONTENT, `questions.c${c}.json`), 'utf8')));

const EXAM_COUNT = 10;
const BASE_SEED = 20261218;
const exams: FixedExam[] = Array.from({ length: EXAM_COUNT }, (_, i) => {
  const seed = BASE_SEED + i;
  return { id: i + 1, seed, questionIds: buildExam(bank, 40, rng(seed)) };
});

writeFileSync(join(CONTENT, 'exams.json'), JSON.stringify(exams, null, 1) + '\n');
const used = new Set(exams.flatMap((e) => e.questionIds));
console.log(`Đã sinh ${exams.length} đề × 40 câu, dùng ${used.size} câu khác nhau trong kho ${bank.length} câu.`);
