// Bộ công cụ chung cho đồ hoạ: kéo thả, bài xếp thứ tự, bài xếp vào vùng.
import { h, shuffle } from "../ui.js";

export function chip(text, data = {}) {
  const c = h("span", { class: "chip", draggable: "true" }, text);
  Object.assign(c.dataset, data);
  c.addEventListener("dragstart", (e) => { c.classList.add("dragging"); e.dataTransfer.setData("text/plain", ""); chip.current = c; });
  c.addEventListener("dragend", () => c.classList.remove("dragging"));
  return c;
}

export function dropZone(el, onDrop) {
  el.addEventListener("dragover", (e) => { e.preventDefault(); el.classList.add("over"); });
  el.addEventListener("dragleave", () => el.classList.remove("over"));
  el.addEventListener("drop", (e) => {
    e.preventDefault(); el.classList.remove("over");
    if (chip.current) onDrop(chip.current, e);
  });
  return el;
}

/** Bài kéo thẻ vào đúng vùng. items: [[nhãn, vùng đúng, giải thích?]] */
export function sortIntoZones(mount, zones, items, note = "") {
  const pool = h("div", { class: "zone" }, h("h4", {}, "Kéo từ đây"));
  const zoneEls = zones.map((z) => dropZone(h("div", { class: "zone" }, h("h4", {}, z)), (c, _) => { zoneEls[zones.indexOf(z)].append(c); c.classList.remove("ok", "bad"); }));
  dropZone(pool, (c) => pool.append(c));
  shuffle(items).forEach(([label, zone, why]) => pool.append(chip(label, { zone, why: why || "" })));
  const msg = h("div", { class: "muted", style: "margin-top:8px" });
  const check = h("button", { class: "btn primary" }, "Kiểm tra");
  check.addEventListener("click", () => {
    let ok = 0, total = 0, tips = [];
    zoneEls.forEach((z, i) => z.querySelectorAll(".chip").forEach((c) => {
      total++;
      const good = c.dataset.zone === zones[i];
      c.classList.toggle("ok", good); c.classList.toggle("bad", !good);
      if (good) ok++; else if (c.dataset.why) tips.push(`${c.textContent}: ${c.dataset.why}`);
    }));
    msg.textContent = `${ok}/${items.length} đúng${total < items.length ? " (còn thẻ chưa kéo)" : ""}. ${tips.join(" · ")}`;
  });
  mount.append(h("div", { class: "zones", style: `grid-template-columns: repeat(${zones.length}, 1fr)` }, ...zoneEls), pool,
    h("div", { class: "row", style: "margin-top:8px" }, check, h("button", { class: "btn", onclick: () => { mount.replaceChildren(); sortIntoZones(mount, zones, items, note); } }, "Làm lại")), msg,
    note ? h("p", { class: "muted" }, note) : null);
}

/** Bài kéo thả xếp đúng thứ tự. steps: danh sách theo thứ tự đúng. */
export function orderSteps(mount, steps, note = "") {
  const slots = steps.map((_, i) => dropZone(h("div", { class: "slot" }, h("span", { class: "n" }, `${i + 1}.`)), (c) => {
    const slot = slots[i];
    const existing = slot.querySelector(".chip");
    if (existing && existing !== c) pool.append(existing);
    slot.append(c); c.classList.remove("ok", "bad");
  }));
  const pool = dropZone(h("div", { class: "zone", style: "min-height:60px" }, h("h4", {}, "Các bước (kéo vào ô)")), (c) => pool.append(c));
  shuffle(steps.map((s, i) => [s, i])).forEach(([s, i]) => pool.append(chip(s, { pos: String(i) })));
  const msg = h("div", { class: "muted" });
  mount.append(h("div", {}, ...slots), pool,
    h("div", { class: "row", style: "margin-top:8px" }, h("button", { class: "btn primary", onclick: () => {
      let ok = 0;
      slots.forEach((s, i) => { const c = s.querySelector(".chip"); if (!c) return; const good = c.dataset.pos === String(i); c.classList.toggle("ok", good); c.classList.toggle("bad", !good); ok += good; });
      msg.textContent = ok === steps.length ? "Chính xác!" : `${ok}/${steps.length} vị trí đúng.`;
    } }, "Kiểm tra"), h("button", { class: "btn", onclick: () => { mount.replaceChildren(); orderSteps(mount, steps, note); } }, "Làm lại"), msg),
    note ? h("p", { class: "muted" }, note) : null);
}

export function svgEl(tag, attrs = {}, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (text !== undefined) el.textContent = text;
  return el;
}
