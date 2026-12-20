// Chuyển ngân hàng câu hỏi MMT (content/mmt/ngan-hang-cau-hoi.md) sang JSON cùng schema với content/triet.
// Chạy: npm run mmt:build   (rồi npm run mmt:exams để sinh lại 10 đề thi thử)
//
// Ra:
//   content/mmt/chapters.json   — Phần 1–8 của bộ A + "Phần 9" = toàn bộ bộ B (bộ B không chia phần)
//   content/mmt/questions.json  — 610 câu
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMmtBank, toQuestions } from './parse-mmt.mjs';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'content', 'mmt');
const md = readFileSync(join(DIR, 'ngan-hang-cau-hoi.md'), 'utf8');

const bank = parseMmtBank(md);
const { chapters, questions } = toQuestions(bank);

const write = (f, data) => writeFileSync(join(DIR, f), JSON.stringify(data, null, 1) + '\n');
write('chapters.json', chapters);
write('questions.json', questions);

const n = (f) => questions.filter(f).length;
console.log(`MMT: ${questions.length} câu (${n((q) => Array.isArray(q.answer))} nhiều đáp án, `
  + `${bank.items.filter((i) => i.meta.loai === 'so-khop').length} so khớp, ${n((q) => q.note)} chưa chắc chắn).`);
for (const c of chapters) console.log(`  Phần ${c.number}: ${n((q) => q.chapter === c.number)} câu · ${c.title}`);
