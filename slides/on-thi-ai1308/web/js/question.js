// Hiển thị một câu trắc nghiệm checkbox và chấm theo công thức của đề thật.
import { h, optionOrder, pillFor } from "./ui.js";
import { scoreQuestion } from "./store.js";

/**
 * @param {object} q câu hỏi
 * @param {{seed:number, chosen?:number[], reveal?:boolean, onChange?:Function, index?:string}} opts
 */
export function renderQuestion(q, opts = {}) {
  const order = optionOrder(q, opts.seed ?? 0.5);
  const chosen = new Set(opts.chosen || []);
  const box = h("div", { class: "q" });
  box.append(
    h("div", { class: "meta" }, `${opts.index ? opts.index + " · " : ""}${q.topic} / ${q.st} · nguồn: ${q.s}`),
    h("div", { class: "stem" }, q.q),
  );
  if (q.c) box.append(h("pre", {}, q.c));
  const list = h("div");
  order.forEach((orig, k) => {
    const cb = h("input", { type: "checkbox", disabled: opts.reveal });
    cb.checked = chosen.has(orig);
    cb.addEventListener("change", () => {
      cb.checked ? chosen.add(orig) : chosen.delete(orig);
      opts.onChange?.([...chosen]);
    });
    let cls = "opt";
    if (opts.reveal) {
      const isAns = q.a.includes(orig);
      if (chosen.has(orig)) cls += isAns ? " right" : " wrong";
      else if (isAns) cls += " missed";
    }
    list.append(h("label", { class: cls }, cb, h("span", {}, `${"abcdefgh"[k]}. ${q.o[orig]}`)));
  });
  box.append(list);
  if (opts.reveal) {
    const score = scoreQuestion(q.a, [...chosen]);
    const letters = order.map((o, k) => (q.a.includes(o) ? "abcdefgh"[k] : null)).filter(Boolean).join(", ");
    box.append(h("div", { class: "feedback" },
      h("div", { class: "row" }, pillFor(score), h("span", {}, `Đáp án đúng: ${letters}`)),
      q.e ? h("div", { style: "margin-top:6px" }, q.e) : null));
  }
  return box;
}
