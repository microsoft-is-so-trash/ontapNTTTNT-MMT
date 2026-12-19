// Parse các file câu hỏi nguồn (đã trích ở tools/.raw bằng prepare.sh) thành JSON thô.
// Chạy: node tools/extract/parse.mjs  → tools/.raw/parsed/<nguồn>.json
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const RAW = join(ROOT, 'tools', '.raw');
const OUT = join(RAW, 'parsed');
mkdirSync(OUT, { recursive: true });

const read = (f) => readFileSync(join(RAW, f), 'utf8').normalize('NFC');

// Dòng watermark / rác cần bỏ.
const JUNK = [
  /Downloaded by/i, /Studocu|Studeersnel|Scan to open/i, /lOMoARcPSD/, /^\s*\d{1,3}\s*$/,
  /Sưu tầm\s*:/, /CHÚC CÁC EM/, /^\s*Page \d+/, /^\s*Tuần \d/, /^\s*Đề số \d/,
  /Khoa Y \(Trường/, /^\s*Bộ câu hỏi ôn tập/,
];
const isJunk = (l) => JUNK.some((r) => r.test(l));

const Q_START = /^\s*Câu\s*(\d+)\s*[:.]\s*(.*)$/;
const OPT = /^\s*([A-Ea-e])\s*[.)]\s*(.*)$/;

/**
 * Parser chung: chia thành câu, phương án. `markers` (tuỳ chọn) nhận diện đáp án trong dòng.
 * Trả về [{ num, chapter, question, options, answer, raw }].
 */
function parseBlocks(lines, { chapterOf = () => null, answerIn } = {}) {
  const out = [];
  let cur = null;
  let target = null; // 'q' | index phương án
  const push = () => { if (cur) out.push(cur); cur = null; };
  lines.forEach((line, i) => {
    if (isJunk(line) || !line.trim()) return;
    const q = line.match(Q_START);
    if (q) {
      push();
      cur = { num: +q[1], chapter: chapterOf(i), question: q[2].trim(), options: [], answer: null };
      target = 'q';
      return;
    }
    if (!cur) return;
    const o = line.match(OPT);
    // Phương án mới chỉ khi đúng thứ tự A,B,C... (tránh nhận nhầm "C. Mác" trong câu)
    if (o && o[1].toUpperCase().charCodeAt(0) - 65 === cur.options.length) {
      cur.options.push(o[2].trim());
      target = cur.options.length - 1;
    } else if (answerIn?.(line, cur)) {
      target = null;
    } else if (target === 'q') {
      cur.question += ' ' + line.trim();
    } else if (target !== null) {
      cur.options[target] += ' ' + line.trim();
    }
  });
  push();
  return out;
}

/**
 * Tách phương án viết liền trên 1 dòng: "x b. y c) z (c) d. t" → [x, y, z (c), t].
 * Tìm lần lượt các chữ b, c, d, e theo thứ tự để không cắt nhầm chữ "c" trong câu.
 */
function splitInline(text, upper = false) {
  const letters = upper ? 'BCDE' : 'bcde';
  const parts = [];
  let rest = text;
  for (const L of letters) {
    const re = new RegExp(`(?:^|[\\s;,.])${L}\\s*[.;)]?\\s+(?=\\S)`);
    const m = rest.match(re);
    if (!m) break;
    parts.push(rest.slice(0, m.index));
    rest = rest.slice(m.index + m[0].length);
  }
  parts.push(rest);
  return parts.map((p) => p.replace(/[;,]\s*$/, '').trim()).filter(Boolean);
}

/** Phương án xếp 2 cột ("a. X c. Z b. Y d. W"): cắt theo nhãn a–d ở mọi thứ tự. Null nếu thiếu nhãn. */
function splitAnyOrder(text) {
  const hits = [...text.matchAll(/(?:^|\s)([a-d])\s*[.)]\s+/g)];
  const letters = hits.map((h) => h[1]);
  if (letters.length !== 4 || new Set(letters).size !== 4) return null;
  const byLetter = {};
  hits.forEach((h, i) => {
    const start = h.index + h[0].length;
    const end = i + 1 < hits.length ? hits[i + 1].index : text.length;
    byLetter[h[1]] = text.slice(start, end).trim();
  });
  return ['a', 'b', 'c', 'd'].map((l) => byLetter[l]);
}

const clean = (s) => s.replace(/\s+/g, ' ').replace(/^[A-Ea-e]\.\s*(?=[A-Ea-e]\.)/, '').trim();

function finalize(src, items) {
  return items.map((it) => ({
    src,
    num: it.num,
    chapter: it.chapter,
    question: clean(it.question),
    options: it.options.map(clean),
    answer: it.answer,
  }));
}

// ---------- 1. 300 câu: "(b)" cuối phương án đúng ----------
function parse300() {
  const items = parseBlocks(read('300_CAU_HOI_TRAC_NGHIEM_TRIET_HOC_MAC_LE_NIN.txt').split('\n'));
  for (const it of items) {
    if (it.options.length > 0 && it.options.length < 3) {
      const rebuilt = it.options.map((o, i) => `${String.fromCharCode(97 + i)}. ${o}`).join(' ');
      it.options = splitAnyOrder(rebuilt) ?? splitInline(rebuilt.slice(3));
    }
    it.options = it.options.map((o, idx) => {
      const m = o.match(/\(\s*([a-eA-E])\s*\)\s*$/);
      if (m) { it.answer = idx; return o.slice(0, m.index); }
      return o;
    });
  }
  return finalize('300cau', items);
}

// ---------- 2. Trắc nghiệm.docx: "ĐÁP ÁN: X" + dạng 1 dòng ----------
// Watermark "Sưu tầm : Cao Thu Hương" nằm chồng lên dòng câu hỏi ở vài trang → bỏ đúng các từ đó
// (mỗi từ 1 lần) khi dòng có đủ cụm tên, để không xoá nhầm chữ "tầm" của câu hỏi.
const WATERMARK = ['Sưu', 'tầm', ':', 'Cao', 'Thu', 'Hương'];
function stripWatermark(words) {
  if (!['Sưu', 'Cao', 'Thu', 'Hương'].every((w) => words.includes(w))) return words;
  const out = [...words];
  for (const w of WATERMARK) { const i = out.indexOf(w); if (i >= 0) out.splice(i, 1); }
  return out;
}

const MARK = '★'; // đánh dấu đoạn được tô màu/highlight trong docx

/** Đọc document.xml: mỗi <w:p> thành 1 dòng; dòng có run tô màu/highlight → thêm MARK. */
function docxLines() {
  const xml = read('docx.xml');
  const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
  return xml.split(/<\/w:p>/).map((p) => {
    let marked = false;
    const text = [...p.matchAll(/<w:r[ >][\s\S]*?<\/w:r>/g)].map(([run]) => {
      const t = [...run.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1]).join('');
      if (t.trim() && /<w:highlight |<w:color w:val="(ff0000|00b0f0)"/.test(run)) marked = true;
      return t;
    }).join('');
    return unesc(text) + (marked ? ` ${MARK}` : '');
  });
}

function parseDocx() {
  const raw = docxLines();
  const lines = [];
  // Tách câu viết 1 dòng: "42. ...A- x.B - y.C - z.D - t.ĐÁP ÁN – B"
  for (const l of raw) {
    const m = l.match(/^(\d+)\.\s*(.+?)A\s*[-–]\s*(.+?)B\s*[-–]\s*(.+?)C\s*[-–]\s*(.+?)D\s*[-–]\s*(.+?)ĐÁP ÁN\s*[-–:]\s*([A-D])/);
    if (m) {
      lines.push(`Câu ${m[1]}: ${m[2]}`, `A. ${m[3]}`, `B. ${m[4]}`, `C. ${m[5]}`, `D. ${m[6]}`, `ĐÁP ÁN: ${m[7]}`);
    } else lines.push(l);
  }
  const chStart = [];
  lines.forEach((l, i) => { if (/^Chương\s+(I{1,3})\b/.test(l)) chStart.push(i); });
  const chapterOf = (i) => chStart.filter((s) => s <= i).length || null;
  const items = parseBlocks(lines, {
    chapterOf,
    answerIn: (l, cur) => {
      const m = l.match(/^\s*(?:ĐÁP ÁN|Đáp án)\s*[:\-–]?\s*([A-Da-d])?\s*$/);
      if (!m) return false;
      if (m[1]) cur.answer = m[1].toUpperCase().charCodeAt(0) - 65;
      return true;
    },
  });
  // Phương án nằm luôn trong câu hỏi: "... ? A. x B. y C. z D. t"
  for (const it of items) {
    if (it.options.length) continue;
    const m = it.question.match(/^(.*?)(?:^|\s)A\s*[.)]\s*(.+)$/);
    if (!m) continue;
    const opts = splitInline(m[2], true);
    if (opts.length >= 3) { it.question = m[1]; it.options = opts; }
  }
  // Đáp án tô màu khi dòng "ĐÁP ÁN:" để trống
  for (const it of items) {
    const marked = it.options.map((o, i) => (o.includes(MARK) ? i : -1)).filter((i) => i >= 0);
    if (!Number.isInteger(it.answer) && marked.length === 1) it.answer = marked[0];
    it.options = it.options.map((o) => o.replaceAll(MARK, ''));
    it.question = it.question.replaceAll(MARK, '');
  }
  return finalize('docx', items);
}

// ---------- 3. Siêu phẩm: bảng "GỢI Ý ĐÁP ÁN" cuối mỗi chương ----------
function parseSieuPham() {
  const text = read('Sieu_pham__1_.txt');
  const chapters = text.split(/CHƯƠNG\s+[123]\s*:/).slice(1);
  const all = [];
  chapters.forEach((part, ci) => {
    const [body, keyPart = ''] = part.split(/GỢI Ý ĐÁP ÁN/);
    const key = new Map();
    for (const m of keyPart.matchAll(/Câu\s*(\d+)\s+([A-D])\b/g)) {
      if (!key.has(+m[1])) key.set(+m[1], m[2].charCodeAt(0) - 65);
    }
    const items = parseBlocks(body.split('\n'), { chapterOf: () => ci + 1 });
    for (const it of items) it.answer = key.has(it.num) ? key.get(it.num) : null;
    all.push(...items);
  });
  return finalize('sieupham', all);
}

// ---------- 4. Bộ câu hỏi: chữ đỏ = đáp án (đọc từ XML của pdftohtml) ----------
function parseBoCauHoi() {
  const xml = read('Bo_cau_hoi_trac_nghiem_Triet_hoc.xml');
  const red = new Set([...xml.matchAll(/fontspec id="(\d+)"[^>]*color="#ff0000"/g)].map((m) => m[1]));
  const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  // Chữ sạch lấy từ pdftotext -bbox; XML chỉ dùng để biết vùng nào màu đỏ.
  const xmlPages = xml.split(/<page /).slice(1);
  const bboxPages = read('Bo_cau_hoi_bbox.html').split(/<page /).slice(1);
  const lines = [];
  bboxPages.forEach((bp, pi) => {
    const xp = xmlPages[pi] ?? '';
    const scale = +(xp.match(/width="(\d+)"/)?.[1] ?? 1) / +(bp.match(/width="([\d.]+)"/)?.[1] ?? 1);
    const redBoxes = [...xp.matchAll(/<text top="(\d+)" left="(\d+)" width="(\d+)" height="(\d+)" font="(\d+)">(.*?)<\/text>/g)]
      .filter((m) => red.has(m[5]) && decode(m[6]).trim())
      .map((m) => ({ t: +m[1] / scale, l: +m[2] / scale, w: +m[3] / scale, h: +m[4] / scale }));
    const words = [...bp.matchAll(/<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)<\/word>/g)]
      .map((m) => ({ x: (+m[1] + +m[3]) / 2, y: (+m[2] + +m[4]) / 2, yMin: +m[2], yMax: +m[4], text: decode(m[5]).normalize('NFC') }));
    const rows = [];
    for (const w of words) {
      w.red = redBoxes.some((b) => w.x >= b.l - 1 && w.x <= b.l + b.w + 1 && w.y >= b.t - 1 && w.y <= b.t + b.h + 1);
      // Cùng dòng nếu khoảng dọc chồng lên nhau ≥ 50% (font khác nhau lệch yMin vài điểm)
      const overlap = (r) => Math.min(r.yMax, w.yMax) - Math.max(r.yMin, w.yMin);
      const row = rows.find((r) => overlap(r) >= 0.5 * Math.min(r.yMax - r.yMin, w.yMax - w.yMin));
      if (row) row.words.push(w); else rows.push({ yMin: w.yMin, yMax: w.yMax, words: [w] });
    }
    rows.sort((a, b) => a.yMin - b.yMin).forEach((r) => {
      r.words.sort((a, b) => a.x - b.x);
      lines.push({ t: stripWatermark(r.words.map((w) => w.text)).join(' '), red: r.words.some((w) => w.red) });
    });
  });
  const items = [];
  let cur = null, target = null;
  for (const { t, red: isRed } of lines) {
    if (isJunk(t) || !t.trim()) continue;
    const q = t.match(Q_START);
    if (q) { if (cur) items.push(cur); cur = { num: +q[1], chapter: null, question: q[2], options: [], answer: null, redOpts: new Set() }; target = 'q'; continue; }
    if (!cur) continue;
    const o = t.match(OPT);
    if (o && o[1].toUpperCase().charCodeAt(0) - 65 === cur.options.length) {
      cur.options.push(o[2]); target = cur.options.length - 1;
    } else if (target === 'q') cur.question += ' ' + t;
    else if (target !== null) cur.options[target] += ' ' + t;
    if (isRed && typeof target === 'number') cur.redOpts.add(target);
  }
  if (cur) items.push(cur);
  for (const it of items) {
    if (it.redOpts.size === 1) it.answer = [...it.redOpts][0];
    else if (it.redOpts.size > 1) it.ambiguous = [...it.redOpts];
  }
  return finalize('bocauhoi', items).map((q, i) => (items[i].ambiguous ? { ...q, note: 'nhiều phương án đỏ' } : q));
}

// ---------- 5. Nguồn không có đáp án ----------
function parseNoKey(file, src, chapter) {
  return finalize(src, parseBlocks(read(file).split('\n'), { chapterOf: () => chapter }));
}

const sources = {
  '300cau': parse300(),
  docx: parseDocx(),
  sieupham: parseSieuPham(),
  bocauhoi: parseBoCauHoi(),
  chuong1: parseNoKey('chuong_1.txt', 'chuong1', 1),
  chuong2: parseNoKey('chuong_2.txt', 'chuong2', 2),
  chuong3: parseNoKey('chuong_3.txt', 'chuong3', 3),
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`deso${n}`, parseNoKey(`de_so_${n}.txt`, `deso${n}`, null)])),
};

for (const [name, items] of Object.entries(sources)) {
  writeFileSync(join(OUT, `${name}.json`), JSON.stringify(items, null, 1));
  const withKey = items.filter((q) => Number.isInteger(q.answer)).length;
  const badOpts = items.filter((q) => q.options.length < 2).length;
  const outOfRange = items.filter((q) => Number.isInteger(q.answer) && q.answer >= q.options.length).length;
  console.log(`${name.padEnd(9)} ${String(items.length).padStart(4)} câu | có đáp án ${String(withKey).padStart(4)} | <2 phương án ${badOpts} | đáp án ngoài phạm vi ${outOfRange}`);
}
