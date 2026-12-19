// Tìm trích dẫn trong giáo trình và suy ra số trang PDF từ mốc <!-- Trang N -->.

/** Chuẩn hoá để so trích dẫn: NFC, bỏ mốc trang, thống nhất ngoặc kép/gạch nối, gộp khoảng trắng, chữ thường. */
export function normalizeForQuote(s) {
  return s.normalize('NFC')
    .replace(/<!--\s*Trang \d+\s*-->/g, ' ')
    .replace(/[“”„‟"«»]/g, '"')
    .replace(/[‘’‚‛']/g, "'")
    .replace(/[‐‑‒–—―]/g, '-')
    .replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** Tạo bộ tra cứu: văn bản chuẩn hoá liền mạch + vị trí bắt đầu của từng trang. */
export function buildQuoteIndex(bookText) {
  const parts = bookText.normalize('NFC').split(/<!--\s*Trang (\d+)\s*-->/);
  // parts = [trước trang đầu, "1", nội dung trang 1, "2", nội dung trang 2, ...]
  let text = normalizeForQuote(parts[0]);
  const pages = [];
  for (let i = 1; i < parts.length; i += 2) {
    pages.push({ start: text.length + 1, page: Number(parts[i]) });
    text += ' ' + normalizeForQuote(parts[i + 1] ?? '');
  }
  return { text, pages };
}

/** Trả về { page } nếu tìm thấy, null nếu không. Trang = trang chứa đầu trích dẫn. */
export function locateQuote(index, quote) {
  const q = normalizeForQuote(quote ?? '');
  if (q.length < 20) return null;
  const at = index.text.indexOf(q);
  if (at < 0) return null;
  let page = index.pages[0]?.page ?? 1;
  for (const p of index.pages) { if (p.start <= at) page = p.page; else break; }
  return { page };
}
