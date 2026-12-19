import type { Question } from './types';

export const EXAM_SIZE = 40;
export const EXAM_MINUTES = 60;

/** PRNG có seed (mulberry32) — cùng seed cho cùng đề, để 10 đề cố định tái lập được. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Chia `size` câu cho các chương theo tỉ lệ số câu mỗi chương trong kho
 * (phương pháp phần dư lớn nhất, tổng luôn đúng bằng size).
 */
export function allocateByChapter(counts: Record<number, number>, size: number): Record<number, number> {
  const chapters = Object.keys(counts).map(Number).filter((c) => counts[c] > 0);
  const total = chapters.reduce((s, c) => s + counts[c], 0);
  if (total < size) throw new Error(`Kho chỉ có ${total} câu, không đủ ${size} câu`);
  const exact = chapters.map((c) => ({ c, v: (counts[c] * size) / total }));
  const result: Record<number, number> = {};
  for (const { c, v } of exact) result[c] = Math.min(Math.floor(v), counts[c]);
  let left = size - Object.values(result).reduce((s, n) => s + n, 0);
  const byRemainder = [...exact].sort((a, b) => b.v - Math.floor(b.v) - (a.v - Math.floor(a.v)));
  while (left > 0) {
    for (const { c } of byRemainder) {
      if (left > 0 && result[c] < counts[c]) { result[c]++; left--; }
    }
  }
  return result;
}

/** Đề `size` câu, phân bổ theo chương, không trùng câu trong đề, xếp theo chương rồi xáo trong chương. */
export function buildExam(bank: readonly Question[], size = EXAM_SIZE, random: () => number = Math.random): string[] {
  const byChapter = new Map<number, Question[]>();
  for (const q of bank) byChapter.set(q.chapter, [...(byChapter.get(q.chapter) ?? []), q]);
  const counts = Object.fromEntries([...byChapter].map(([c, qs]) => [c, qs.length]));
  const quota = allocateByChapter(counts, size);
  return [...byChapter.keys()].sort((a, b) => a - b)
    .flatMap((c) => shuffle(byChapter.get(c)!, random).slice(0, quota[c]).map((q) => q.id));
}
