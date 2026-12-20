// Kiểm tra kho đề. Dùng chung cho tools/validate.mjs và test.

const BASIS = new Set(['key', 'textbook', 'generated', 'suggested']);

const ID_PATTERN = { triet: /^triet-c[123]-\d{4,}$/, mmt: /^mmt-[ab]-\d{3}$/ };

import { normalizeForQuote } from './quote.mjs';
export { normalizeForQuote };

/**
 * @param {Array<object>} questions
 * @param {{ textbook?: string, exams?: Array<{id:number, questionIds:string[]}>, subject?: 'triet'|'mmt',
 *   chapters?: number[], verbatim?: boolean }} opts
 *   verbatim: kho giữ nguyên văn đề gốc (MMT) → cho phép câu lặp lại và phương án trùng chữ như đề gốc.
 * @returns {string[]} danh sách lỗi (rỗng = hợp lệ)
 */
export function validateBank(questions, { textbook, exams, subject = 'triet', chapters = [1, 2, 3], verbatim = false } = {}) {
  const errors = [];
  const ids = new Set();
  const stems = new Map();
  const book = textbook ? normalizeForQuote(textbook) : null;

  for (const q of questions) {
    const at = q?.id ?? '(không id)';
    const err = (m) => errors.push(`${at}: ${m}`);
    if (typeof q.id !== 'string' || !ID_PATTERN[subject].test(q.id)) err('id sai định dạng');
    if (q.subject !== subject) err(`subject phải là ${subject}`);
    if (ids.has(q.id)) err('trùng id');
    ids.add(q.id);
    if (!chapters.includes(q.chapter)) err(`chapter phải thuộc ${chapters.join(', ')}`);
    if (subject === 'triet' && q.id && q.chapter && !q.id.startsWith(`triet-c${q.chapter}-`)) err('id không khớp chương');
    if (typeof q.question !== 'string' || q.question.trim().length < 8) err('câu hỏi rỗng/quá ngắn');
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) err('số phương án phải từ 2 đến 5');
    else if (q.options.some((o) => typeof o !== 'string' || !o.trim())) err('có phương án rỗng');
    else if (!verbatim && new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) err('phương án trùng nhau');
    const keys = Array.isArray(q.answer) ? q.answer : [q.answer];
    if (!keys.length || keys.some((k) => !Number.isInteger(k) || k < 0 || k >= (q.options?.length ?? 0))) err('answer ngoài phạm vi');
    if (Array.isArray(q.answer) && (q.answer.length < 2 || new Set(q.answer).size !== q.answer.length)) err('câu nhiều đáp án cần ≥ 2 đáp án khác nhau');
    if (!BASIS.has(q.answer_basis)) err('answer_basis không hợp lệ');
    if (!Array.isArray(q.origin) || !q.origin.length) err('thiếu origin');

    // Câu tự xác định đáp án hoặc câu mới soạn: bắt buộc giải thích + trích dẫn giáo trình.
    const needsSource = q.answer_basis === 'textbook' || q.answer_basis === 'generated';
    if (needsSource && !q.explanation?.trim()) err('thiếu giải thích');
    if (needsSource && !q.source) err('thiếu nguồn giáo trình');
    if (q.source) {
      if (!q.source.quote || q.source.quote.trim().length < 20) err('quote quá ngắn');
      if (!Number.isInteger(q.source.pdf_page) || q.source.pdf_page < 1 || q.source.pdf_page > 495) err('pdf_page ngoài 1–495');
      if (book && q.source.quote && !book.includes(normalizeForQuote(q.source.quote))) err('quote KHÔNG có trong giáo trình');
    }

    const stem = `${q.question}|${(q.options ?? []).join('|')}`.toLowerCase().replace(/\s+/g, ' ');
    if (stems.has(stem)) { if (!verbatim) err(`trùng nội dung với ${stems.get(stem)}`); }
    else stems.set(stem, q.id);
  }

  for (const e of exams ?? []) {
    const uniq = new Set(e.questionIds);
    if (e.questionIds.length !== 40) errors.push(`đề ${e.id}: có ${e.questionIds.length} câu, cần 40`);
    if (uniq.size !== e.questionIds.length) errors.push(`đề ${e.id}: có câu trùng`);
    for (const id of e.questionIds) if (!ids.has(id)) errors.push(`đề ${e.id}: câu ${id} không có trong kho`);
  }
  return errors;
}
