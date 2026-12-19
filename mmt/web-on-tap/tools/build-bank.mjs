// Gộp các nguồn đã parse → kho đề content/triet/questions.c{1,2,3}.json
// Câu lỗi / chưa có đáp án → content/triet/review/*.json (không lên web).
// Chạy: node tools/build-bank.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize, tokens, jaccard } from './lib/text.mjs';
import { makeChapterGuesser } from './lib/chapter.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PARSED = join(ROOT, 'tools', '.raw', 'parsed');
const CONTENT = join(ROOT, 'content', 'triet');
const REVIEW = join(CONTENT, 'review');
mkdirSync(REVIEW, { recursive: true });

const load = (n) => JSON.parse(readFileSync(join(PARSED, `${n}.json`), 'utf8'));
// Thứ tự ưu tiên khi gộp trùng: nguồn có chia chương rõ ràng trước.
const KEYED = ['sieupham', 'docx', 'bocauhoi', '300cau'];
const NOKEY = ['chuong1', 'chuong2', 'chuong3', 'deso1', 'deso2', 'deso3', 'deso4', 'deso5'];

const textbookGuess = makeChapterGuesser(readFileSync(join(ROOT, 'tools', '.raw', 'giaotrinh.md'), 'utf8'));
// Câu gần giống một câu đã biết chương (Jaccard ≥ 0,3) → lấy chương đó; còn lại đoán theo giáo trình.
// Đo bằng leave-one-out trên Siêu phẩm + docx: đúng ~92% (chỉ giáo trình: ~86%).
const NEIGHBOR_MIN = 0.3;
function guessChapter(q) {
  const t = tokens(`${q.question} ${q.options.join(' ')}`);
  let best = 0, chapter = 0;
  for (const b of bank) {
    if (b.chapterGuessed) continue;
    const s = jaccard(t, b._at);
    if (s > best) { best = s; chapter = b.chapter; }
  }
  return best >= NEIGHBOR_MIN ? chapter : textbookGuess(`${q.question} ${q.options[q.answer] ?? q.options.join(' ')}`);
}

// ---------- Gom câu ----------
const valid = (q) => q.options.length >= 2 && q.options.length <= 5 && Number.isInteger(q.answer)
  && q.answer < q.options.length && q.question.length >= 8 && q.options.every((o) => o.length > 0)
  && new Set(q.options.map((o) => o.trim().toLowerCase())).size === q.options.length;

const bank = [];
const review = { parse_error: [], answer_conflict: [], no_key: [] };

function findDup(q) {
  const qt = tokens(q.question);
  const ot = tokens(q.options.join(' '));
  // Trùng = câu hỏi gần như giống hệt VÀ bộ phương án gần giống (câu điền khuyết ngắn
  // như "Triết học là …" có cùng thân câu nhưng là câu khác nhau).
  return bank.find((b) => (normalize(b.question) === normalize(q.question) || jaccard(qt, b._qt) >= 0.85)
    && jaccard(ot, b._ot) >= 0.6);
}

for (const src of KEYED) {
  for (const raw of load(src)) {
    const ref = `${src}#${raw.chapter ? `c${raw.chapter}-` : ''}${raw.num}`;
    if (!valid(raw)) { review.parse_error.push({ ...raw, ref }); continue; }
    const dup = findDup(raw);
    if (dup) {
      const a = normalize(dup.options[dup.answer]), b = normalize(raw.options[raw.answer]);
      const same = a === b || a.includes(b) || b.includes(a) || jaccard(tokens(a), tokens(b)) >= 0.8;
      const sameOptions = jaccard(tokens(raw.options.join(' ')), dup._ot) >= 0.85;
      if (same || sameOptions) {
        dup.origin.push(ref);
        if (!same) dup._conflicts.push(`${ref}: đáp án "${raw.options[raw.answer]}"`);
        continue;
      }
      // Đáp án khác và bộ phương án khác đáng kể → là câu khác, giữ riêng.
    }
    bank.push({
      ...raw,
      chapter: raw.chapter ?? guessChapter(raw),
      chapterGuessed: !raw.chapter,
      origin: [ref],
      _qt: tokens(raw.question),
      _ot: tokens(raw.options.join(' ')),
      _at: tokens(`${raw.question} ${raw.options.join(' ')}`),
      _conflicts: [],
    });
  }
}

// Câu không có đáp án: nếu trùng câu trong kho thì chỉ ghi thêm nguồn; còn lại → review/no_key
for (const src of NOKEY) {
  for (const raw of load(src)) {
    const ref = `${src}#${raw.num}`;
    if (raw.options.length < 2) { review.parse_error.push({ ...raw, ref }); continue; }
    const dup = findDup(raw);
    if (dup) { dup.origin.push(ref); continue; }
    const chapter = raw.chapter ?? guessChapter({ ...raw, answer: null });
    const nd = review.no_key.find((r) => normalize(r.question) === normalize(raw.question));
    if (nd) nd.origin.push(ref);
    else review.no_key.push({ ...raw, chapter, origin: [ref] });
  }
}

// Câu có đáp án mâu thuẫn giữa các nguồn → để review, chưa lên web (sẽ xử lý theo giáo trình ở bước 3d)
const clean = [];
for (const q of bank) {
  if (q._conflicts.length) review.answer_conflict.push({ question: q.question, options: q.options, answer: q.answer, chapter: q.chapter, origin: q.origin, conflicts: q._conflicts });
  else clean.push(q);
}

// ---------- Ghi file; giữ id ổn định theo origin đầu tiên ----------
const idFile = join(CONTENT, 'ids.json');
const ids = existsSync(idFile) ? JSON.parse(readFileSync(idFile, 'utf8')) : {};
const nextNum = [0, 0, 0, 0];
for (const id of Object.values(ids)) { const [, c, n] = id.match(/c(\d)-(\d+)/); nextNum[c] = Math.max(nextNum[c], +n); }

const byChapter = { 1: [], 2: [], 3: [] };
const usedKeys = new Set();
for (const q of clean) {
  // Nguồn có thể lặp số câu (vd Siêu phẩm) → thêm hậu tố để khoá id là duy nhất
  let key = q.origin[0];
  for (let k = 2; usedKeys.has(key); k++) key = `${q.origin[0]}~${k}`;
  usedKeys.add(key);
  if (!ids[key] || !ids[key].startsWith(`triet-c${q.chapter}-`)) ids[key] = `triet-c${q.chapter}-${String(++nextNum[q.chapter]).padStart(4, '0')}`;
  byChapter[q.chapter].push({
    id: ids[key],
    subject: 'triet',
    chapter: q.chapter,
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: null,
    source: null,
    origin: q.origin,
    answer_basis: 'key',
    note: q.chapterGuessed ? 'chương xác định tự động theo nội dung' : null,
  });
}
for (const c of [1, 2, 3]) {
  byChapter[c].sort((a, b) => a.id.localeCompare(b.id));
  writeFileSync(join(CONTENT, `questions.c${c}.json`), JSON.stringify(byChapter[c], null, 1) + '\n');
}
writeFileSync(idFile, JSON.stringify(ids, null, 1) + '\n');
for (const [k, v] of Object.entries(review)) writeFileSync(join(REVIEW, `${k}.json`), JSON.stringify(v, null, 1) + '\n');

console.log('Kho đề:', Object.fromEntries(Object.entries(byChapter).map(([c, v]) => [`chương ${c}`, v.length])), 'tổng', clean.length);
console.log('Review:', Object.fromEntries(Object.entries(review).map(([k, v]) => [k, v.length])));
