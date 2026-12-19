// Đoán chương (1–3) của một câu hỏi bằng mô hình từ vựng (cụm 2 từ) của từng chương giáo trình.
import { tokens } from './text.mjs';

// Dòng bắt đầu Ch.1, Ch.2, Ch.3, phụ lục trong giaotrinh.md (xem PLAN.md mục 1.1)
export const CHAPTER_LINES = [244, 4803, 12117, 21353];

export function makeChapterGuesser(giaoTrinhMd) {
  const lines = giaoTrinhMd.normalize('NFC').split('\n');
  const vocab = [0, 1, 2].map((i) => {
    const freq = new Map();
    for (const t of tokens(lines.slice(CHAPTER_LINES[i], CHAPTER_LINES[i + 1]).join(' '), 2)) freq.set(t, (freq.get(t) ?? 0) + 1);
    return freq;
  });
  const totals = vocab.map((f) => [...f.values()].reduce((a, b) => a + b, 0));
  return function guessChapter(text) {
    const scores = [0, 0, 0];
    for (const t of new Set(tokens(text, 2))) {
      const p = vocab.map((f, i) => ((f.get(t) ?? 0) + 0.5) / totals[i]);
      const sum = p.reduce((a, b) => a + b, 0);
      p.forEach((v, i) => { scores[i] += Math.log(v / sum); });
    }
    return scores.indexOf(Math.max(...scores)) + 1;
  };
}
