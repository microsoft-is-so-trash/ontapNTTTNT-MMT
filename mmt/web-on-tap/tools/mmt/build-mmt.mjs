// Chuyển ngân hàng câu hỏi MMT (content/mmt/ngan-hang-cau-hoi.md) sang JSON cùng schema với content/triet.
// Chạy: npm run mmt:build   (rồi npm run mmt:exams để sinh lại 10 đề thi thử)
//
// Ra:
//   content/mmt/chapters.json   — Phần 1–8 theo bộ A; câu bộ B xếp vào phần theo content/mmt/giai-thich/b-*.json
//   content/mmt/questions.json  — 610 câu, kèm giải thích từ content/mmt/giai-thich/*.json
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAnnotations, parseMmtBank, toQuestions } from './parse-mmt.mjs';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'content', 'mmt');
const md = readFileSync(join(DIR, 'ngan-hang-cau-hoi.md'), 'utf8');

const bank = parseMmtBank(md);
const { chapters, questions } = toQuestions(bank, loadAnnotations(join(DIR, 'giai-thich')));

const write = (f, data) => writeFileSync(join(DIR, f), JSON.stringify(data, null, 1) + '\n');
write('chapters.json', chapters);
write('questions.json', questions);

const n = (f) => questions.filter(f).length;
console.log(`MMT: ${questions.length} câu (${n((q) => Array.isArray(q.answer))} nhiều đáp án, `
  + `${bank.items.filter((i) => i.meta.loai === 'so-khop').length} so khớp, ${n((q) => q.note)} chưa chắc chắn).`);
const nb = (c, b) => n((q) => q.chapter === c && q.id.startsWith(`mmt-${b}-`));
for (const c of chapters) console.log(`  Phần ${c.number}: ${nb(c.number, 'a')} + ${nb(c.number, 'b')} câu · ${c.title}`);
