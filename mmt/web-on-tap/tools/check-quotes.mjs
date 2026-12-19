// Kiểm tra mọi "quote" trong 1 file JSON có thật trong giáo trình không.
// Dùng: node tools/check-quotes.mjs content/triet/work/generated/c1.json
// In ra các mục có quote không tìm thấy (kèm chỉ số), để sửa trước khi gộp.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildQuoteIndex, locateQuote } from './lib/quote.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const triet = join(ROOT, '..', 'Triết');
const book = readFileSync(join(triet, readdirSync(triet).find((f) => f.endsWith('.md'))), 'utf8');
const index = buildQuoteIndex(book);

const file = process.argv[2];
if (!file) { console.error('Cần đường dẫn file JSON'); process.exit(2); }
const data = JSON.parse(readFileSync(file, 'utf8'));
// Gom mọi object có "quote" (mảng câu hỏi, hoặc file tóm tắt có sections/flashcards)
const items = [];
(function walk(x, path) {
  if (Array.isArray(x)) x.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (x && typeof x === 'object') {
    if ('quote' in x) items.push({ path, quote: x.quote });
    for (const [k, v] of Object.entries(x)) if (typeof v === 'object') walk(v, `${path}.${k}`);
  }
})(data, '');
const bad = items.filter((it) => it.quote && !locateQuote(index, it.quote));
for (const b of bad) console.log(`KHÔNG THẤY ${b.path}: ${String(b.quote).slice(0, 90)}`);
console.log(`${items.length - bad.length}/${items.length} quote tìm thấy trong giáo trình.`);
process.exit(bad.length ? 1 : 0);
