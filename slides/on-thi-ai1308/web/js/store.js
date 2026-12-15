// Lưu tiến độ trong localStorage; mọi thao tác bọc try/catch.
const KEY = "aiptit-ontap-v1";

function readAll() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function writeAll(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn("Không lưu được tiến độ", e); }
}
export function get(name, fallback) {
  const v = readAll()[name];
  return v === undefined ? fallback : v;
}
export function set(name, value) {
  writeAll({ ...readAll(), [name]: value });
}

// Chấm đúng công thức Moodle của đề: +1/số đáp án đúng cho mỗi ô đúng, −0,5 mỗi ô sai, không âm.
export function scoreQuestion(answer, chosen) {
  const right = chosen.filter((i) => answer.includes(i)).length;
  const wrong = chosen.filter((i) => !answer.includes(i)).length;
  return Math.max(0, right / answer.length - 0.5 * wrong);
}

// Hộp Leitner: sai → hộp 1 (10 phút); đúng → lên hộp (1 giờ, 1 ngày, 3 ngày).
const DELAY = [10 * 60e3, 10 * 60e3, 60 * 60e3, 24 * 3600e3, 3 * 24 * 3600e3];
export function recordAttempt(q, chosen, score) {
  const stats = get("stats", {});
  const old = stats[q.id] || { box: 0, seen: 0, best: 0, last: 0 };
  const box = score === 1 ? Math.min(old.box + 1, 4) : 1;
  const next = { box, seen: old.seen + 1, best: Math.max(old.best, score), last: score, due: Date.now() + DELAY[box] };
  set("stats", { ...stats, [q.id]: next });
  if (score < 1) {
    const errors = get("errors", []);
    const entry = { id: q.id, chosen, score, at: Date.now() };
    set("errors", [entry, ...errors.filter((e) => e.id !== q.id)].slice(0, 400));
  }
  return next;
}
