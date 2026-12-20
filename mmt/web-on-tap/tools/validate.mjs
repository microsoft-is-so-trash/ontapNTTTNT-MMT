// Kiểm tra kho đề trước khi build. Lỗi → exit 1 → build dừng, Vercel giữ bản cũ.
// Trích dẫn chỉ kiểm tra được khi có giáo trình ở máy (../Triết/*.md); trên Vercel bước đó bỏ qua.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBank } from './lib/validate-core.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (subject, f) => JSON.parse(readFileSync(join(ROOT, 'content', subject, f), 'utf8'));
const readExams = (subject) => (existsSync(join(ROOT, 'content', subject, 'exams.json')) ? read(subject, 'exams.json') : []);
let failed = false;

function report(name, questions, exams, errors, extra) {
  console.log(`${name}: ${questions.length} câu; ${exams.length} đề thi thử. ${extra}`);
  if (errors.length) {
    failed = true;
    console.error(`  ${errors.length} lỗi:\n` + errors.slice(0, 50).map((e) => `  - ${e}`).join('\n'));
  }
}

// Triết
{
  const questions = [1, 2, 3].flatMap((c) => read('triet', `questions.c${c}.json`));
  const exams = readExams('triet');
  const triet = join(ROOT, '..', 'Triết');
  const bookFile = existsSync(triet) ? readdirSync(triet).find((f) => f.endsWith('.md')) : null;
  const textbook = bookFile ? readFileSync(join(triet, bookFile), 'utf8') : undefined;
  const count = (b) => questions.filter((q) => q.answer_basis === b).length;
  report('Triết', questions, exams, validateBank(questions, { textbook, exams }),
    `(key ${count('key')}, textbook ${count('textbook')}, generated ${count('generated')}). `
    + (textbook ? 'Đã đối chiếu trích dẫn với giáo trình.' : 'Không thấy giáo trình ở máy này → bỏ qua kiểm tra trích dẫn.'));
}

// Mạng máy tính (giữ nguyên văn 2 bộ đề gốc)
{
  const questions = read('mmt', 'questions.json');
  const exams = readExams('mmt');
  const chapters = read('mmt', 'chapters.json').map((c) => c.number);
  report('MMT', questions, exams, validateBank(questions, { exams, subject: 'mmt', chapters, verbatim: true }),
    `(${questions.filter((q) => Array.isArray(q.answer)).length} câu nhiều đáp án, ${questions.filter((q) => q.note).length} câu có ghi chú).`);
}

if (failed) process.exit(1);
console.log('Hợp lệ.');
