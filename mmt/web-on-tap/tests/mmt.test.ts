import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { isCorrect, isRightOption } from '../src/lib/answer';
import { scoreAttempt } from '../src/lib/scoring';
import { loadAnnotations, needsFixedOrder, parseMmtBank, toQuestions } from '../tools/mmt/parse-mmt.mjs';
import { fileURLToPath } from 'node:url';
import { validateBank } from '../tools/lib/validate-core.mjs';
import type { Question } from '../src/lib/types';

const mq = (answer: number | number[], options = ['IP', 'ARP', 'UDP', 'TCP']): Question => ({
  id: 'mmt-b-111', subject: 'mmt', chapter: 9, question: 'Giao thức nào thuộc tầng vận chuyển?', options, answer,
  explanation: null, source: null, origin: ['bo-B#111'], answer_basis: 'suggested', note: null,
});

describe('chấm câu MMT', () => {
  test('câu nhiều đáp án: phải chọn đúng và đủ, thứ tự chọn không quan trọng', () => {
    const q = mq([2, 3]);
    expect(isCorrect(q, [3, 2])).toBe(true);
    expect(isCorrect(q, [2])).toBe(false);
    expect(isCorrect(q, [1, 2, 3])).toBe(false);
    expect(isCorrect(q, 2)).toBe(false);
  });
  test('phương án trùng chữ với đáp án (lỗi đề gốc) cũng tính đúng', () => {
    const q = mq(2, ['1-A', '1-B', '1-C', '1-C']);
    expect(isRightOption(q, 3)).toBe(true);
    expect(isCorrect(q, 3)).toBe(true);
    expect(isCorrect(q, 0)).toBe(false);
  });
  test('scoreAttempt: mảng rỗng tính là bỏ trống', () => {
    const byId = new Map([['x', mq([2, 3])], ['y', mq([0, 1])]]);
    expect(scoreAttempt({ questionIds: ['x', 'y'], answers: { x: [2, 3], y: [] } }, byId))
      .toEqual({ total: 2, correct: 1, wrong: 0, blank: 1, score: 5 });
  });
  test('phương án nhắc tới phương án khác thì giữ thứ tự', () => {
    expect(needsFixedOrder(['a', 'b', 'Cả A và B', 'Không câu nào'])).toBe(true);
    expect(needsFixedOrder(['x', 'y', 'Tất cả đều đúng'])).toBe(true);
    expect(needsFixedOrder(['1-D; 2-B; 3-A', '1-A; 2-B; 3-C'])).toBe(false);
  });
});

describe('ngân hàng câu hỏi MMT', () => {
  const md = readFileSync(new URL('../content/mmt/ngan-hang-cau-hoi.md', import.meta.url), 'utf8');
  const ann = loadAnnotations(fileURLToPath(new URL('../content/mmt/giai-thich', import.meta.url)));
  const { chapters, questions } = toQuestions(parseMmtBank(md), ann) as { chapters: { number: number }[]; questions: Question[] };

  test('đủ 610 câu, đúng số câu từng loại', () => {
    expect(questions).toHaveLength(610);
    expect(questions.filter((q) => q.id.startsWith('mmt-a-'))).toHaveLength(296);
    expect(questions.filter((q) => Array.isArray(q.answer))).toHaveLength(17);
    expect(questions.filter((q) => q.question.startsWith('Hãy so khớp'))).toHaveLength(60);
    expect(chapters.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(questions.every((q) => q.explanation && q.explanation.length > 20)).toBe(true);
  });
  test('content/mmt/questions.json khớp file .md (đã chạy npm run mmt)', () => {
    const saved = JSON.parse(readFileSync(new URL('../content/mmt/questions.json', import.meta.url), 'utf8'));
    expect(saved).toEqual(questions);
  });
  test('qua validate', () => {
    expect(validateBank(questions, { subject: 'mmt', chapters: chapters.map((c) => c.number), verbatim: true })).toEqual([]);
  });
  test('câu so khớp có bảng chuyển thành chữ, câu có kết quả lệnh giữ khối ```', () => {
    const match = questions.find((q) => q.id === 'mmt-b-255')!;
    expect(match.question).toContain('Phần 1:\n1 – Máy Client');
    expect(match.question).toContain('Phần 2:\nA – Hoạt động như là một Client và Server');
    expect(questions.find((q) => q.id === 'mmt-a-165')!.question).toMatch(/```\nNetwork Destination/);
    expect(questions.some((q) => /\\</.test(q.question + q.options.join()))).toBe(false);
  });
});
