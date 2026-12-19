// Tiện ích so khớp văn bản tiếng Việt dùng chung cho các script.

/** Chuẩn hoá để so trùng: NFC, chữ thường, bỏ dấu câu và khoảng trắng thừa. */
export function normalize(s) {
  return s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

/** Danh sách token (từ đơn, hoặc cụm n từ liền nhau khi n > 1). */
export function tokens(s, n = 1) {
  const w = normalize(s).split(' ').filter(Boolean);
  if (n === 1) return w;
  const out = [];
  for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(' '));
  return out;
}

/** Hệ số Jaccard giữa 2 danh sách token (0–1). */
export function jaccard(a, b) {
  const A = new Set(a), B = new Set(b);
  if (!A.size && !B.size) return 1;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}
