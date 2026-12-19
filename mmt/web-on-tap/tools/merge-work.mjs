// Gộp kết quả soạn trong content/triet/work/** vào kho đề và nội dung web.
// Chạy SAU build-bank.mjs (kho gốc mới dựng lại), ví dụ: npm run bank
//
// Nguyên tắc: chỉ nhận mục có trích dẫn tìm thấy trong giáo trình; số trang do script tự tính.
// Báo cáo các thay đổi (đặc biệt là đáp án bị sửa theo giáo trình) ở content/triet/work/report.md.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildQuoteIndex, locateQuote } from './lib/quote.mjs';
import { tokens, jaccard } from './lib/text.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content', 'triet');
const WORK = join(CONTENT, 'work');
const LETTER = 'ABCDE';

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const listJson = (dir) => (existsSync(join(WORK, dir)) ? readdirSync(join(WORK, dir)).filter((f) => f.endsWith('.json')).sort() : []);
const triet = join(ROOT, '..', 'Triết');
const index = buildQuoteIndex(readFileSync(join(triet, readdirSync(triet).find((f) => f.endsWith('.md'))), 'utf8'));

/** Trả về source đã kiểm chứng, hoặc null nếu quote không có trong giáo trình. */
function verifiedSource(item) {
  if (!item?.quote) return null;
  const hit = locateQuote(index, item.quote);
  return hit ? { section: String(item.section ?? '').trim(), pdf_page: hit.page, quote: item.quote.replace(/\s+/g, ' ').trim() } : null;
}

const report = { answerChanged: [], explainedNoQuote: 0, explainedOk: 0, explainedMissing: [], wrongChapter: [], resolvedAdded: 0, resolvedNull: 0, resolvedBadQuote: 0, generatedAdded: 0, generatedDropped: [], summaryNoQuote: 0 };

// ---------- Kho gốc + id ----------
const bank = { 1: readJson(join(CONTENT, 'questions.c1.json')), 2: readJson(join(CONTENT, 'questions.c2.json')), 3: readJson(join(CONTENT, 'questions.c3.json')) };
const idFile = join(CONTENT, 'ids.json');
const ids = readJson(idFile);
const nextNum = [0, 0, 0, 0];
for (const id of Object.values(ids)) { const [, c, n] = id.match(/c(\d)-(\d+)/); nextNum[c] = Math.max(nextNum[c], +n); }
const idFor = (key, chapter) => {
  if (!ids[key]?.startsWith(`triet-c${chapter}-`)) ids[key] = `triet-c${chapter}-${String(++nextNum[chapter]).padStart(4, '0')}`;
  return ids[key];
};
const byId = new Map(Object.values(bank).flat().map((q) => [q.id, q]));

// ---------- C. Giải thích + kiểm tra đáp án ----------
for (const f of listJson('explained')) {
  for (const e of readJson(join(WORK, 'explained', f))) {
    const q = byId.get(e.id);
    if (!q) continue;
    if (e.wrong_chapter) report.wrongChapter.push(e.id);
    const src = verifiedSource(e);
    const ta = Number.isInteger(e.textbook_answer) && e.textbook_answer < q.options.length ? e.textbook_answer : null;
    if (src && ta !== null && ta !== q.answer) {
      // Chỉ sửa đáp án khi có trích dẫn kiểm chứng được.
      report.answerChanged.push({ id: q.id, question: q.question, from: `${LETTER[q.answer]}. ${q.options[q.answer]}`, to: `${LETTER[ta]}. ${q.options[ta]}`, page: src.pdf_page });
      q.note = [q.note, `Đáp án bộ đề gốc là ${LETTER[q.answer]} ("${q.options[q.answer]}"); đã sửa theo giáo trình.`].filter(Boolean).join(' ');
      q.answer = ta;
      q.answer_basis = 'textbook';
    }
    if (e.explanation?.trim() && (src || ta === null || ta === q.answer)) {
      q.explanation = e.explanation.trim();
      q.source = src;
      if (src) report.explainedOk++; else report.explainedNoQuote++;
    }
  }
}
for (const q of byId.values()) if (!q.explanation) report.explainedMissing.push(q.id);

// ---------- B. Câu chưa có đáp án → thêm vào kho ----------
// Thứ tự khớp với tools/prep-work.mjs: no_key rồi đến answer_conflict của từng chương.
// Dùng ghép theo vị trí vì nhiều đề/phần trong PDF gốc đánh lại từ "Câu 1" (trùng origin[0]).
const noKeyList = readJson(join(CONTENT, 'review', 'no_key.json'));
const conflictList = readJson(join(CONTENT, 'review', 'answer_conflict.json'));
const usedReviewKeys = new Set();
const stemOf = (q) => `${q.question}|${(q.options ?? []).join('|')}`.toLowerCase().replace(/\s+/g, ' ');
const bankStems = new Set(Object.values(bank).flat().map(stemOf));
for (const c of [1, 2, 3]) {
  const reviewItems = [...noKeyList.filter((x) => x.chapter === c), ...conflictList.filter((x) => x.chapter === c)];
  const resFiles = listJson('resolved').filter((f) => f.startsWith(`c${c}-`) || f === `c${c}.json`);
  const resolvedItems = resFiles.flatMap((f) => readJson(join(WORK, 'resolved', f)));
  resolvedItems.forEach((r, idx) => {
    const raw = reviewItems[idx];
    if (!raw || raw.origin[0] !== r.key) {
      throw new Error(`Lệch thứ tự resolved chương ${c} tại vị trí ${idx}: mong đợi ${raw?.origin[0]}, gặp ${r.key}`);
    }
    if (!Number.isInteger(r.answer) || r.answer >= raw.options.length) { report.resolvedNull++; return; }
    if (new Set(raw.options.map((o) => o.trim().toLowerCase())).size !== raw.options.length) { report.resolvedNull++; return; }
    const src = verifiedSource(r);
    if (!src || !r.explanation?.trim()) { report.resolvedBadQuote++; return; }
    const st = stemOf(raw);
    if (bankStems.has(st)) return;
    bankStems.add(st);
    let idKey = raw.origin[0];
    for (let k = 2; usedReviewKeys.has(idKey); k++) idKey = `${raw.origin[0]}~${k}`;
    usedReviewKeys.add(idKey);
    const id = idFor(idKey, raw.chapter);
    const q = { id, subject: 'triet', chapter: raw.chapter, question: raw.question, options: raw.options, answer: r.answer,
      explanation: r.explanation.trim(), source: src, origin: raw.origin, answer_basis: 'textbook',
      note: raw.conflicts ? 'Các bộ đề gốc cho đáp án khác nhau; đáp án theo giáo trình.' : null };
    bank[raw.chapter] = bank[raw.chapter].filter((x) => x.id !== id).concat(q);
    report.resolvedAdded++;
  });
}

// ---------- A. Câu mới soạn ----------
const allTokens = () => Object.values(bank).flat().map((q) => tokens(q.question));
for (const f of listJson('generated')) {
  const chapter = Number(f.match(/c(\d)/)?.[1]);
  const existing = allTokens();
  readJson(join(WORK, 'generated', f)).forEach((g, i) => {
    const drop = (why) => report.generatedDropped.push(`${f}#${i}: ${why}`);
    if (!Array.isArray(g.options) || g.options.length !== 4 || !Number.isInteger(g.answer) || g.answer < 0 || g.answer > 3) return drop('sai định dạng phương án/đáp án');
    if (new Set(g.options.map((o) => String(o).trim().toLowerCase())).size !== 4) return drop('phương án trùng nhau');
    const src = verifiedSource(g);
    if (!src) return drop('quote không có trong giáo trình');
    if (!g.explanation?.trim()) return drop('thiếu giải thích');
    const t = tokens(g.question);
    if (existing.some((e) => jaccard(t, e) >= 0.8)) return drop('trùng câu đã có');
    existing.push(t);
    const id = idFor(`gen:${f.replace(/\.json$/, '')}:${i}`, chapter);
    bank[chapter] = bank[chapter].filter((x) => x.id !== id).concat({
      id, subject: 'triet', chapter, question: g.question.trim(), options: g.options.map((o) => String(o).trim()), answer: g.answer,
      explanation: g.explanation.trim(), source: src, origin: ['generated'], answer_basis: 'generated', note: null,
    });
    report.generatedAdded++;
  });
}

// ---------- D. Tóm tắt + flashcard ----------
const flashcards = [];
for (const f of listJson('summaries')) {
  const s = readJson(join(WORK, 'summaries', f));
  const chapter = Number(s.chapter);
  const withSource = (x) => { const src = verifiedSource(x); if (!src) report.summaryNoQuote++; return src; };
  const summary = {
    chapter,
    sections: (s.sections ?? []).map((sec, si) => ({
      id: `c${chapter}-s${si + 1}`,
      title: sec.title,
      points: (sec.points ?? []).filter((p) => p.text).map((p) => ({ text: p.text, plain: p.plain ?? '', source: withSource(p) })),
    })),
  };
  writeFileSync(join(CONTENT, `summaries.c${chapter}.json`), JSON.stringify(summary, null, 1) + '\n');
  (s.flashcards ?? []).filter((c) => c.front && c.back).forEach((c, i) => flashcards.push({
    id: `triet-fc-c${chapter}-${String(i + 1).padStart(3, '0')}`, chapter, front: c.front, back: c.back, plain: c.plain ?? '', source: withSource(c),
  }));
}
if (flashcards.length) writeFileSync(join(CONTENT, 'flashcards.json'), JSON.stringify(flashcards, null, 1) + '\n');

// ---------- Ghi kho + báo cáo ----------
for (const c of [1, 2, 3]) writeFileSync(join(CONTENT, `questions.c${c}.json`), JSON.stringify(bank[c].sort((a, b) => a.id.localeCompare(b.id)), null, 1) + '\n');
writeFileSync(idFile, JSON.stringify(ids, null, 1) + '\n');

const md = [
  '# Báo cáo gộp nội dung', '',
  `- Giải thích có trích dẫn kiểm chứng: ${report.explainedOk}; giải thích không có trích dẫn: ${report.explainedNoQuote}; chưa có giải thích: ${report.explainedMissing.length}`,
  `- Câu chưa có đáp án → đã thêm vào kho: ${report.resolvedAdded}; giáo trình không đủ căn cứ: ${report.resolvedNull}; bị loại vì trích dẫn sai/thiếu: ${report.resolvedBadQuote}`,
  `- Câu mới soạn đã thêm: ${report.generatedAdded}; bị loại: ${report.generatedDropped.length}`,
  `- Điểm tóm tắt/flashcard không có trích dẫn kiểm chứng: ${report.summaryNoQuote}`,
  `- Câu agent cho là sai chương: ${report.wrongChapter.length}${report.wrongChapter.length ? ` (${report.wrongChapter.join(', ')})` : ''}`,
  '', `## Đáp án đã sửa theo giáo trình (${report.answerChanged.length})`, '',
  'Mỗi dòng: câu hỏi · đáp án bộ đề gốc → đáp án theo giáo trình · trang giáo trình. Nên xem lại các dòng này.', '',
  ...report.answerChanged.map((a) => `- \`${a.id}\` ${a.question}\n  - Gốc: ${a.from}\n  - Sửa: ${a.to} (trang ${a.page})`),
  '', '## Câu mới bị loại', '', ...report.generatedDropped.map((d) => `- ${d}`), '',
].join('\n');
writeFileSync(join(WORK, 'report.md'), md);
console.log(md.split('\n').slice(2, 8).join('\n'));
console.log(`Đáp án sửa theo giáo trình: ${report.answerChanged.length}. Kho: c1 ${bank[1].length} · c2 ${bank[2].length} · c3 ${bank[3].length}. Flashcard: ${flashcards.length}.`);
