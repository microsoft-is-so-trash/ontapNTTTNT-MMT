import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { isCorrect, isRightOption } from '../src/lib/answer';
import { scoreAttempt } from '../src/lib/scoring';
import { loadAnnotations, needsFixedOrder, parseMmtBank, toQuestions } from '../tools/mmt/parse-mmt.mjs';
import { parseCheatSheet, parseFlashcards, parseSummary } from '../tools/mmt/parse-notes.mjs';
import { fileURLToPath } from 'node:url';
import { validateBank } from '../tools/lib/validate-core.mjs';
import type { CheatSheet, Flashcard, Notes, Question } from '../src/lib/types';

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

describe('tóm tắt và flashcard MMT', () => {
  const read = (f: string) => readFileSync(new URL(`../content/mmt/${f}`, import.meta.url), 'utf8');
  const { anchors, notes } = parseSummary(read('tom-tat-kien-thuc.md')) as { anchors: Set<string>; notes: Notes };
  const cards = parseFlashcards(read('flashcards.md'), anchors) as Flashcard[];
  const sheet = parseCheatSheet(read('cheat-sheet.md'), anchors) as CheatSheet;

  test('đủ 98 anchor, 8 phần, 426 thẻ (khớp kiem-tra.py)', () => {
    expect(anchors.size).toBe(98);
    expect(notes.chapters.map((c) => c.chapter)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(notes.extras.map((e) => e.id)).toEqual(['cong-thuc', 'bay']);
    expect(cards).toHaveLength(426);
    expect(cards.filter((c) => c.priority === 3)).toHaveLength(285);
    const perDeck = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => cards.filter((c) => c.chapter === n).length);
    expect(perDeck).toEqual([54, 33, 57, 73, 91, 80, 14, 24]);
    expect(cards.filter((c) => c.table)).toHaveLength(14);
  });
  test('mọi mục có độ ưu tiên; liên kết nội bộ đổi sang route của web', () => {
    const secs = notes.chapters.flatMap((c) => c.sections);
    expect(secs.every((s) => s.priority && s.html.length > 0)).toBe(true);
    const html = [...secs, ...notes.extras].map((s) => s.html).join('');
    expect(html).toContain('href="#/mmt/tom-tat/c1-tre"');
    expect(html).not.toMatch(/href="#[a-z]/);
    expect(html).not.toContain('<script');
  });
  test('summary.json và flashcards.json khớp file .md (đã chạy npm run mmt)', () => {
    expect(JSON.parse(read('summary.json'))).toEqual({ ...notes, cheatsheet: sheet });
    expect(JSON.parse(read('flashcards.json'))).toEqual(cards);
  });
  test('cheat sheet: 9 mục có id tra-cuu-1 … tra-cuu-9, bảng giữ dấu | trong công thức', () => {
    expect(sheet.sections.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `tra-cuu-${n}`));
    expect(sheet.sections[3].short).toBe('Lớp địa chỉ IPv4');
    expect(sheet.sections.every((s) => s.html.includes('<table>'))).toBe(true);
    expect(sheet.sections[2].html).toContain('β·|SampleRTT − EstimatedRTT|');
    expect(() => parseCheatSheet('# T\n\n## 2. Sai thứ tự\n', anchors)).toThrow(/không đúng thứ tự/);
    expect(() => parseCheatSheet('# T\n\n## 1. A\n[x](#khong-co)\n', anchors)).toThrow(/anchor không tồn tại/);
    const all = sheet.intro + sheet.sections.map((s) => s.title + s.html).join('');
    expect(all).not.toMatch(/file 0\d/);
    expect(all).toContain('href="#/mmt/tom-tat/c6-domain"');
  });
  test('thẻ sai định dạng thì báo lỗi', () => {
    const bad = '---\ntong_so_the: 1\n---\n::: card id=c1-001 deck=c1 type=sai priority=3 tags=x\nQ: a\nA: Đáp án\nSEE: khong-co\nSRC: s\n:::';
    expect(() => parseFlashcards(bad, anchors)).toThrow(/type không hợp lệ[\s\S]*SEE trỏ tới anchor không có/);
  });
});
