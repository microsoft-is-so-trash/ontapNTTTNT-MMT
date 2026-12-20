// Chuyển ngân hàng câu hỏi MMT (content/mmt/ngan-hang-cau-hoi.md) sang JSON cùng schema với content/triet.
// Chạy: npm run mmt:build   (rồi npm run mmt:exams để sinh lại 10 đề thi thử)
//
// Ra:
//   content/mmt/chapters.json   — Phần 1–8 theo bộ A; câu bộ B xếp vào phần theo content/mmt/giai-thich/b-*.json
//   content/mmt/questions.json  — 610 câu, kèm giải thích từ content/mmt/giai-thich/*.json
//   content/mmt/summary.json    — tóm tắt kiến thức (từ tom-tat-kien-thuc.md, Markdown đã đổi sang HTML)
//                                 + cheat sheet tra cứu nhanh (từ cheat-sheet.md)
//   content/mmt/flashcards.json — 426 thẻ (từ flashcards.md)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAnnotations, parseMmtBank, toQuestions } from './parse-mmt.mjs';
import { parseCheatSheet, parseFlashcards, parseSummary } from './parse-notes.mjs';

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

const { anchors, notes } = parseSummary(readFileSync(join(DIR, 'tom-tat-kien-thuc.md'), 'utf8'));
const cards = parseFlashcards(readFileSync(join(DIR, 'flashcards.md'), 'utf8'), anchors);
notes.cheatsheet = parseCheatSheet(readFileSync(join(DIR, 'cheat-sheet.md'), 'utf8'), anchors);
write('summary.json', notes);
write('flashcards.json', cards);
console.log(`Tóm tắt: ${notes.chapters.reduce((s, c) => s + c.sections.length, 0)} mục trong ${notes.chapters.length} phần + ${notes.extras.length} mục chung. `
  + `Cheat sheet: ${notes.cheatsheet.sections.length} mục. Flashcard: ${cards.length} thẻ (${cards.filter((c) => c.priority === 3).length} thẻ ưu tiên 3).`);
