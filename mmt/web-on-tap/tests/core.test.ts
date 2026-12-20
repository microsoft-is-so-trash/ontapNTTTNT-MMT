import { describe, expect, test } from 'vitest';
import { scoreAttempt, scoreOutOf10, wrongOrBlankIds } from '../src/lib/scoring';
import { allocateByChapter, buildExam, rng, shuffle } from '../src/lib/exam-builder';
import { parseState, STORAGE_VERSION } from '../src/lib/storage';
import { validateBank } from '../tools/lib/validate-core.mjs';
import type { Question } from '../src/lib/types';

const q = (id: string, chapter: number, answer = 0): Question => ({
  id, subject: 'triet', chapter, question: `Câu hỏi số ${id}?`, options: ['A', 'B', 'C', 'D'], answer,
  explanation: null, source: null, origin: ['test'], answer_basis: 'key', note: null,
});
const bank = (n: Record<number, number>) =>
  Object.entries(n).flatMap(([c, k]) => Array.from({ length: k }, (_, i) => q(`triet-c${c}-${String(i + 1).padStart(4, '0')}`, +c)));

describe('scoring', () => {
  test('điểm thang 10 khớp 3 mẫu quan sát trên onthiptit', () => {
    expect(scoreOutOf10(129, 148)).toBe(8.7);
    expect(scoreOutOf10(17, 19)).toBe(8.9);
    expect(scoreOutOf10(1, 2)).toBe(5);
  });
  test('tổng 0 câu cho 0 điểm thay vì NaN', () => expect(scoreOutOf10(0, 0)).toBe(0));
  test('đếm đúng, sai, bỏ trống và lấy danh sách câu cần ôn lại', () => {
    const byId = new Map(['a', 'b', 'c'].map((id) => [id, q(id, 1, 1)]));
    const attempt = { questionIds: ['a', 'b', 'c'], answers: { a: 1, b: 0 } };
    expect(scoreAttempt(attempt, byId)).toEqual({ total: 3, correct: 1, wrong: 1, blank: 1, score: 3.3 });
    expect(wrongOrBlankIds(attempt, byId)).toEqual(['b', 'c']);
  });
});

describe('exam-builder', () => {
  test('chia 40 câu theo tỉ lệ chương, tổng luôn đúng 40', () => {
    const a = allocateByChapter({ 1: 361, 2: 473, 3: 302 }, 40);
    expect(a[1] + a[2] + a[3]).toBe(40);
    expect(a).toEqual({ 1: 13, 2: 17, 3: 10 });
  });
  test('báo lỗi khi kho không đủ câu', () => expect(() => allocateByChapter({ 1: 5 }, 40)).toThrow());
  test('đề có 40 câu khác nhau, tái lập được theo seed', () => {
    const b = bank({ 1: 50, 2: 60, 3: 40 });
    const e1 = buildExam(b, 40, rng(7));
    expect(e1).toHaveLength(40);
    expect(new Set(e1).size).toBe(40);
    expect(buildExam(b, 40, rng(7))).toEqual(e1);
    expect(buildExam(b, 40, rng(8))).not.toEqual(e1);
  });
  test('shuffle không làm thay đổi mảng gốc', () => {
    const src = [1, 2, 3, 4];
    const out = shuffle(src, rng(1));
    expect(src).toEqual([1, 2, 3, 4]);
    expect([...out].sort()).toEqual(src);
  });
});

describe('storage', () => {
  test('dữ liệu hỏng hoặc khác version → khởi tạo lại, không ném lỗi', () => {
    expect(parseState('{không phải json').attempts).toEqual({});
    expect(parseState(JSON.stringify({ version: 999, attempts: { x: {} } })).attempts).toEqual({});
    expect(parseState(null).version).toBe(STORAGE_VERSION);
  });
  test('bỏ từng attempt hỏng, giữ attempt hợp lệ', () => {
    const good = { id: 'g', questionIds: [], answers: {}, mode: 'exam', startedAt: 1 };
    const s = parseState(JSON.stringify({ version: STORAGE_VERSION, attempts: { g: good, bad: { id: 3 } }, knownCards: ['c', 5] }));
    expect(Object.keys(s.attempts)).toEqual(['g']);
    expect(s.knownCards).toEqual(['c']);
  });
});

describe('validate', () => {
  test('kho hợp lệ không có lỗi', () => expect(validateBank(bank({ 1: 3 }))).toEqual([]));
  test('bắt đáp án ngoài phạm vi và trùng id', () => {
    const b = [q('triet-c1-0001', 1, 9), q('triet-c1-0001', 1)];
    const errs = validateBank(b).join('\n');
    expect(errs).toContain('answer ngoài phạm vi');
    expect(errs).toContain('trùng id');
  });
  test('câu mới soạn phải có trích dẫn có thật trong giáo trình', () => {
    const fake = { ...q('triet-c2-0001', 2), answer_basis: 'generated', explanation: 'Giải thích.',
      source: { section: '2.1', pdf_page: 10, quote: 'một câu không hề có trong giáo trình đâu nhé' } };
    const real = { ...fake, id: 'triet-c2-0002', question: 'Câu khác?',
      source: { ...fake.source, quote: 'vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan' } };
    const book = 'Lênin viết: Vật chất là một phạm trù triết học <!-- Trang 10 --> dùng để chỉ thực tại khách quan.';
    const errs = validateBank([fake, real], { textbook: book });
    expect(errs).toEqual(['triet-c2-0001: quote KHÔNG có trong giáo trình']);
  });
  test('đề thi phải đủ 40 câu không trùng, có trong kho', () => {
    const b = bank({ 1: 40 });
    const ids = b.map((x) => x.id);
    expect(validateBank(b, { exams: [{ id: 1, questionIds: ids }] })).toEqual([]);
    const errs = validateBank(b, { exams: [{ id: 2, questionIds: [...ids.slice(0, 39), ids[0]] }] }).join('\n');
    expect(errs).toContain('có câu trùng');
  });
});

import { parseHash } from '../src/router';
import { remainingSec } from '../src/pages/Attempt';

describe('router', () => {
  test('nhận diện các route chính và route lạ', () => {
    expect(parseHash('')).toEqual({ name: 'home' });
    expect(parseHash('#/triet/thi-thu')).toEqual({ name: 'exams', subject: 'triet' });
    expect(parseHash('#/lam-bai/abc')).toEqual({ name: 'attempt', id: 'abc' });
    expect(parseHash('#/triet/khong-co')).toEqual({ name: 'notFound' });
  });
});

describe('đồng hồ thi', () => {
  test('tính giây còn lại; luyện tập không giới hạn', () => {
    expect(remainingSec({ durationSec: 3600, startedAt: 0 }, 61 * 60 * 1000)).toBe(-60);
    expect(remainingSec({ durationSec: null, startedAt: 0 }, 1e9)).toBe(Infinity);
  });
});

import { loadState, saveState } from '../src/lib/storage';

describe('storage bị chặn', () => {
  test('không có localStorage → trạng thái rỗng, ghi trả về false thay vì ném lỗi', () => {
    expect(loadState().attempts).toEqual({});
    expect(saveState(loadState())).toBe(false);
    const broken = { getItem: () => { throw new Error('SecurityError'); }, setItem: () => { throw new Error('QuotaExceeded'); } };
    expect(loadState(broken).attempts).toEqual({});
    expect(saveState(loadState(), broken)).toBe(false);
  });
});

import { showsAnswerNow } from '../src/lib/answer';
describe('hiện đáp án ngay', () => {
  test('luyện tập luôn chấm ngay; thi thử chỉ khi bật instant', () => {
    expect(showsAnswerNow({ mode: 'practice' })).toBe(true);
    expect(showsAnswerNow({ mode: 'exam' })).toBe(false);
    expect(showsAnswerNow({ mode: 'exam', instant: true })).toBe(true);
    expect(showsAnswerNow({ mode: 'exam', instant: false })).toBe(false);
  });
});
