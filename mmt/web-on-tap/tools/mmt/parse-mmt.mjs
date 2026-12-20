// Parser cho content/mmt/ngan-hang-cau-hoi.md. Quy ước định dạng ghi ở đầu file .md đó.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const LETTERS = 'ABCDE';

/**
 * Đọc content/mmt/giai-thich/*.json → Map id → { g: giải thích, p: phần (chỉ bộ B) }.
 * Bộ A: "A-001": "giải thích"; bộ B: "B-001": { "p": 1, "g": "giải thích" } (bộ B gốc không chia phần).
 */
export function loadAnnotations(dir) {
  const map = new Map();
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    for (const [id, v] of Object.entries(JSON.parse(readFileSync(join(dir, f), 'utf8')))) {
      if (map.has(id)) throw new Error(`${f}: ${id} bị lặp`);
      map.set(id, typeof v === 'string' ? { g: v, p: null } : v);
    }
  }
  return map;
}

/** Bỏ escape Markdown (`\<` → `<`). */
const unescape = (s) => s.replace(/\\([<>*_|`#[\]\\])/g, '$1');

/** Bảng so khớp `| Phần 1 | Nội dung |` → dòng chữ "Phần 1:" + "1 – …". */
function tableToText(rows) {
  const cells = rows.map((r) => r.replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => unescape(c.trim())));
  const [head, , ...body] = cells;
  return [`${head[0]}:`, ...body.map(([k, v]) => `${k} – ${v}`)].join('\n');
}

/** Nối các dòng đề bài: giữ xuống dòng, gộp nhiều dòng trống thành một đoạn trống; khối ``` giữ nguyên. */
function joinStem(lines) {
  const out = [];
  let fence = false;
  let table = [];
  const flushTable = () => { if (table.length) { out.push(tableToText(table)); table = []; } };
  for (const l of lines) {
    if (l.startsWith('```')) { flushTable(); fence = !fence; out.push(l); continue; }
    if (fence) { out.push(l); continue; }
    if (l.startsWith('|')) { table.push(l); continue; }
    flushTable();
    out.push(unescape(l));
  }
  flushTable();
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * @returns {{ parts: Map<number,string>, items: Array<{meta:object, stem:string, options:string[], answerLine:string[]}> }}
 */
export function parseMmtBank(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const parts = new Map();
  const items = [];
  let cur = null;
  let started = false; // bỏ qua phần hướng dẫn ở đầu file (có ví dụ ### thụt lề)

  const finish = () => {
    if (!cur) return;
    const { meta, body } = cur;
    const stem = [];
    const options = [];
    let answerLine = null;
    for (const l of body) {
      const opt = l.match(/^- ([A-E])\. (.*)$/);
      const ans = l.match(/^\*\*Đáp án:\*\* ([A-E](?:, [A-E])*)/);
      if (ans) answerLine = ans[1].split(', ');
      else if (opt) {
        if (opt[1] !== LETTERS[options.length]) throw new Error(`${meta.id}: phương án ${opt[1]} sai thứ tự`);
        options.push(unescape(opt[2].trim()));
      } else if (options.length && l.trim() && !answerLine) {
        throw new Error(`${meta.id}: dòng lạ sau phương án: ${l}`);
      } else if (!options.length) stem.push(l);
    }
    items.push({ meta, stem: joinStem(stem), options, answerLine });
    cur = null;
  };

  for (const l of lines) {
    if (/^# Bộ A/.test(l)) started = true;
    if (!started) continue;
    const part = l.match(/^## Phần (\d+)\. (.+)$/);
    if (l.startsWith('# ') || l.startsWith('## ')) { finish(); if (part) parts.set(Number(part[1]), part[2].trim()); continue; }
    if (l.startsWith('### ')) { finish(); cur = { id: l.slice(4).trim(), meta: null, body: [] }; continue; }
    if (!cur) continue;
    const m = l.match(/^<!-- (\{.*\}) -->$/);
    if (m && !cur.meta) { cur.meta = JSON.parse(m[1]); if (cur.meta.id !== cur.id) throw new Error(`${cur.id}: id metadata lệch`); continue; }
    cur.body.push(l);
  }
  finish();
  return { parts, items };
}

/** Phương án nhắc tới phương án khác ("Cả A và B", "Tất cả đều đúng") → không được xáo thứ tự. */
export function needsFixedOrder(options) {
  return options.some((o) => /\b[A-E]\s*(,|và|\+|&|hoặc)\s*[A-E]\b/.test(o)
    || /(tất cả|cả hai|cả ba|cả bốn|các (câu|phương án|đáp án|ý|khẳng định) trên|đều (đúng|sai)|không (có )?(câu|phương án|đáp án) nào)/i.test(o));
}

const joinNotes = (a, b) => (a ? `${a} ${b}` : b);

const LOW_CONFIDENCE = 'Đáp án gợi ý chưa chắc chắn: đề mơ hồ, có nhiều phương án cùng hợp lý hoặc kiến thức nằm ngoài giáo trình.';

export function toQuestions({ parts, items }, annotations) {
  const chapters = [...parts].sort((a, b) => a[0] - b[0]).map(([number, title]) => ({ number, title }));
  const missing = items.filter(({ meta }) => !annotations.get(meta.id)?.g?.trim()).map(({ meta }) => meta.id);
  if (missing.length) throw new Error(`Thiếu giải thích: ${missing.join(', ')}`);
  const unknown = [...annotations.keys()].filter((id) => !items.some(({ meta }) => meta.id === id));
  if (unknown.length) throw new Error(`Giải thích cho câu không có trong ngân hàng: ${unknown.join(', ')}`);

  const questions = items.map(({ meta, stem, options, answerLine }) => {
    const keys = [].concat(meta.dap_an);
    if (!answerLine || keys.join() !== answerLine.join()) throw new Error(`${meta.id}: đáp án metadata ≠ dòng Đáp án`);
    const idx = keys.map((k) => LETTERS.indexOf(k));
    if (idx.some((i) => i < 0 || i >= options.length)) throw new Error(`${meta.id}: đáp án ngoài phạm vi`);
    const multi = meta.loai === 'nhieu-dap-an';
    if (multi !== idx.length > 1) throw new Error(`${meta.id}: loại câu không khớp số đáp án`);
    const ann = annotations.get(meta.id);
    const chapter = meta.bo === 'A' ? meta.phan : ann.p;
    if (!parts.has(chapter)) throw new Error(`${meta.id}: phần ${chapter} không tồn tại`);
    if (meta.bo === 'A' && ann.p != null) throw new Error(`${meta.id}: bộ A đã có phần, không ghi p`);
    const q = {
      id: `mmt-${meta.bo.toLowerCase()}-${meta.id.slice(2)}`,
      subject: 'mmt',
      chapter,
      question: stem,
      options,
      answer: multi ? idx : idx[0],
      explanation: ann.g.trim(),
      source: null,
      origin: [`bo-${meta.bo}#${meta.so_goc}`],
      answer_basis: 'suggested',
      note: meta.do_tin_cay === 'thap' ? LOW_CONFIDENCE : null,
    };
    if (needsFixedOrder(options)) q.keep_order = true;
    if (new Set(options).size !== options.length) {
      q.note = joinNotes(q.note, multi
        ? 'Đề gốc có hai phương án giống hệt nhau.'
        : 'Đề gốc có hai phương án giống hệt nhau; chọn phương án nào trong hai cũng tính đúng nếu đó là đáp án.');
    }
    return q;
  });

  // Câu lặp lại nguyên văn trong đề gốc: giữ cả hai, ghi chú để biết.
  const seen = new Map();
  for (const q of questions) {
    const key = `${q.question}|${q.options.join('|')}`.toLowerCase().replace(/\s+/g, ' ');
    const first = seen.get(key);
    if (first) q.note = joinNotes(q.note, `Câu này lặp lại nguyên văn câu ${first.origin[0].replace(/^bo-(\w)#(.+)$/, '$2 của bộ $1')} trong đề gốc.`);
    else seen.set(key, q);
  }
  return { chapters, questions };
}
