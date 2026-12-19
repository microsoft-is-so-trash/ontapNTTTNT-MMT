// Kiểm tra kho đề trước khi build. Lỗi → exit 1 → build dừng, Vercel giữ bản cũ.
// Trích dẫn chỉ kiểm tra được khi có giáo trình ở máy (../Triết/*.md); trên Vercel bước đó bỏ qua.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBank } from './lib/validate-core.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content', 'triet');
const read = (f) => JSON.parse(readFileSync(join(CONTENT, f), 'utf8'));

const questions = [1, 2, 3].flatMap((c) => read(`questions.c${c}.json`));
const exams = existsSync(join(CONTENT, 'exams.json')) ? read('exams.json') : [];

const triet = join(ROOT, '..', 'Triết');
const bookFile = existsSync(triet) ? readdirSync(triet).find((f) => f.endsWith('.md')) : null;
const textbook = bookFile ? readFileSync(join(triet, bookFile), 'utf8') : undefined;

const errors = validateBank(questions, { textbook, exams });
const count = (b) => questions.filter((q) => q.answer_basis === b).length;
console.log(`Kho đề: ${questions.length} câu (key ${count('key')}, textbook ${count('textbook')}, generated ${count('generated')}); ${exams.length} đề thi thử.`);
console.log(textbook ? 'Đã đối chiếu trích dẫn với giáo trình.' : 'Không thấy giáo trình ở máy này → bỏ qua kiểm tra trích dẫn.');
if (errors.length) {
  console.error(`\n${errors.length} lỗi:\n` + errors.slice(0, 50).map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Hợp lệ.');
