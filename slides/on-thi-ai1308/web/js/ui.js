// Tiện ích dựng DOM an toàn (không dùng innerHTML với dữ liệu).
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "style") el.style.cssText = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function toast(msg) {
  const t = h("div", { class: "toast" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}

export function shuffle(arr, seed = Math.random()) {
  const a = [...arr];
  let s = Math.floor(seed * 2 ** 31) || 1;
  const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Xáo thứ tự đáp án nhưng giữ đáp án kiểu "All/None of the..." ở cuối, giống đề thật.
export function optionOrder(q, seed) {
  const idx = q.o.map((_, i) => i);
  const tail = idx.filter((i) => /^(All|None)\b/.test(q.o[i]));
  const head = idx.filter((i) => !tail.includes(i));
  return [...shuffle(head, seed), ...tail];
}

export function pillFor(score) {
  const cls = score >= 1 ? "full" : score > 0 ? "part" : "zero";
  return h("span", { class: `score-pill ${cls}` }, `${Math.round(score * 100) / 100} điểm`);
}

export async function api(path, opts) {
  const res = await fetch(path, opts);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.detail || `Lỗi ${res.status}`);
  return body;
}
