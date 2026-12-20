// Sinh 10 đề thi thử cố định cho mỗi môn (seed cố định → chạy lại ra đúng các đề cũ nếu kho không đổi).
// Chạy: npm run gen:exams            (cả hai môn)
//       node tools/gen-exams.ts mmt  (một môn)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildExam, rng } from '../src/lib/exam-builder.ts';
import type { FixedExam, Question } from '../src/lib/types.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'content');
const read = (subject: string, f: string): Question[] => JSON.parse(readFileSync(join(ROOT, subject, f), 'utf8'));

const BANKS: Record<string, { seed: number; load: () => Question[] }> = {
  triet: { seed: 20261218, load: () => [1, 2, 3].flatMap((c) => read('triet', `questions.c${c}.json`)) },
  mmt: { seed: 20261220, load: () => read('mmt', 'questions.json') },
};

const EXAM_COUNT = 10;
const subjects = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(BANKS);
for (const subject of subjects) {
  const cfg = BANKS[subject];
  if (!cfg) throw new Error(`Không có môn ${subject}`);
  const bank = cfg.load();
  const exams: FixedExam[] = Array.from({ length: EXAM_COUNT }, (_, i) => {
    const seed = cfg.seed + i;
    return { id: i + 1, seed, questionIds: buildExam(bank, 40, rng(seed)) };
  });
  writeFileSync(join(ROOT, subject, 'exams.json'), JSON.stringify(exams, null, 1) + '\n');
  const used = new Set(exams.flatMap((e) => e.questionIds));
  console.log(`${subject}: ${exams.length} đề × 40 câu, dùng ${used.size} câu khác nhau trong kho ${bank.length} câu.`);
}
