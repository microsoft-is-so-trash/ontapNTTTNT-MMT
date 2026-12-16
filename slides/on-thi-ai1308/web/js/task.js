// Trình soạn bài code (script bash hoặc bộ file) và gửi lên bộ chấm sandbox.
import { h, toast } from "./ui.js";
import { gradeTask } from "./data.js";
import { get, set } from "./store.js";
import { renderTerminal } from "./terminal.js";

const MODE_LABEL = { script: "Nộp script bash (như ô Bash commands)", files: "Nộp bộ file dự án (như file ZIP)" };

/**
 * @param {object} task bài thực hành (không có lệnh kiểm tra)
 * @param {{storeKey:string, examMode?:boolean, onGraded?:Function}} opts
 */
export function renderTask(task, opts) {
  const saved = get(opts.storeKey, null);
  let draft = saved?.draft ?? (task.mode === "script" ? "" : { ...(task.files_template || {}) });
  let current = task.mode === "files" ? Object.keys(draft)[0] : null;
  const root = h("div", { class: "card" });
  const crit = h("ul", { class: "crit" });
  const out = h("pre", { style: "display:none" });
  const save = (extra = {}) => set(opts.storeKey, { ...get(opts.storeKey, {}), draft, ...extra });

  function showResult(res) {
    crit.replaceChildren(...task.criteria.map((name, i) => {
      const r = res?.results?.[i];
      return h("li", { class: r && r.passed !== null ? (r.passed ? "pass" : "fail") : "wait" }, name);
    }));
    if (res) {
      crit.append(h("li", {}, h("b", {}, `Điểm: ${res.score}/100 (${res.passed}/${res.total} tiêu chí)`)));
      out.textContent = res.output || "(không có output)";
      out.style.display = res.output ? "block" : "none";
      if (res.mode === "static") crit.append(h("li", { class: "muted" }, "Máy chấm đang lỗi nên chỉ chấm phần quét nội dung. Thử bấm Chấm bài lại sau ít giây."));
    }
  }

  const editor = h("textarea", { class: "editor", spellcheck: "false" });
  editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); editor.setRangeText("    ", editor.selectionStart, editor.selectionEnd, "end"); editor.dispatchEvent(new Event("input")); }
  });
  editor.addEventListener("input", () => {
    if (task.mode === "script") draft = editor.value; else draft = { ...draft, [current]: editor.value };
    save();
  });
  const tabs = h("div", { class: "filetabs" });
  function drawTabs() {
    if (task.mode !== "files") return;
    tabs.replaceChildren(...Object.keys(draft).map((p) =>
      h("button", { class: p === current ? "on" : "", onclick: () => { current = p; editor.value = draft[p]; drawTabs(); } }, p)),
      h("button", { onclick: () => {
        const name = prompt("Tên file mới (vd: routers/chat.py)");
        if (name && !(name in draft)) { draft = { ...draft, [name]: "" }; current = name; editor.value = ""; save(); drawTabs(); }
      } }, "+ file"));
  }
  editor.value = task.mode === "script" ? draft : draft[current] || "";
  drawTabs();

  const gradeBtn = h("button", { class: "btn primary" }, "Chấm bài");
  gradeBtn.addEventListener("click", async () => {
    gradeBtn.disabled = true; gradeBtn.textContent = "Đang chấm trên máy ảo (5-30 giây)…";
    try {
      const res = task.mode === "script" ? await gradeTask(task, draft, null) : await gradeTask(task, null, draft);
      const best = Math.max(res.score, get(opts.storeKey, {}).best ?? 0);
      save({ last: res, best });
      showResult(res);
      opts.onGraded?.(res);
    } catch (e) { toast(e.message); }
    finally { gradeBtn.disabled = false; gradeBtn.textContent = "Chấm bài"; }
  });

  const solBtn = !opts.examMode && task.has_solution ? h("button", { class: "btn", onclick: async () => {
    if (!confirm("Xem lời giải mẫu? Nên tự làm trước.")) return;
    const { solution } = task;
    if (task.mode === "script") { draft = solution; editor.value = solution; }
    else { draft = { ...solution }; current = Object.keys(draft)[0]; editor.value = draft[current]; drawTabs(); }
    save();
  } }, "Xem lời giải mẫu") : null;

  root.append(
    h("h3", {}, task.title),
    h("div", { class: "muted", style: "font-size:13px" }, `${MODE_LABEL[task.mode]} · nhóm: ${task.group}`),
    h("ol", { class: "steps" }, ...task.prompt.split("\n").map((l) => h("li", {}, l.replace(/^- /, "")))),
    task.mode === "script" ? h("div", { class: "warn" }, h("b", {}, "⚠ Chạy như máy chấm thi: "), "lệnh nào lỗi thì script DỪNG NGAY ở dòng đó, toàn bộ các dòng bên dưới bị bỏ qua và không được điểm. Kiểm tra từng dòng trong terminal trước khi nộp.") : null,
    tabs, editor,
    h("div", { class: "row", style: "margin-top:8px" }, gradeBtn, solBtn,
      saved?.best !== undefined ? h("span", { class: "muted" }, `Điểm cao nhất: ${saved.best}`) : null),
    h("h4", {}, "Tiêu chí chấm"), crit, out,
    renderTerminal(task.mode === "script" ? { getScript: () => draft, strict: true } : { getFiles: () => draft }),
  );
  showResult(saved?.last);
  return root;
}
