// Điểm vào: tải dữ liệu, định tuyến theo hash, dựng các màn hình.
import { h, api, shuffle, toast, pillFor } from "./ui.js";
import { get, set, scoreQuestion, recordAttempt } from "./store.js";
import { renderQuestion } from "./question.js";
import { renderTask } from "./task.js";
import { renderTerminal } from "./terminal.js";
import { MEMORY } from "./memory.js";
import { SUMMARY } from "./summary.js";
import { DIAGRAMS, COMMANDS, EXAM_COMMANDS } from "./summary-extra.js";
import { VIZ } from "./viz/index.js";
import { loadData } from "./data.js";

const EXAM_AT = new Date("2026-12-17T15:30:00+07:00");
const TOPICS = {
  git: { title: "Git", groups: ["git", "github"] },
  linux: { title: "Linux", groups: ["linux", "users"] },
  docker: { title: "Docker", groups: ["docker"] },
  fastapi: { title: "FastAPI + PostgreSQL", groups: ["fastapi", "postgres"] },
  cicd: { title: "CI/CD", groups: [] },
  cloud: { title: "EC2 + Caddy/HTTPS", groups: [] },
};
const app = document.getElementById("app");
let DATA = { bank: {}, byId: {}, tasks: [], taskById: {}, exams: [] };

async function load() {
  const { bank, vi, tasks, full, exams } = await loadData();
  const byId = {};
  [...Object.values(bank), ...Object.values(vi)].flat().forEach((q) => (byId[q.id] = q));
  DATA = { bank, vi, byId, tasks, full, taskById: Object.fromEntries(tasks.map((t) => [t.id, t])), exams };
}

function tickCountdown() {
  const el = document.getElementById("countdown");
  const ms = EXAM_AT - Date.now();
  if (ms <= 0) { el.textContent = "Đã tới giờ thi"; return; }
  const hh = Math.floor(ms / 3600e3), mm = Math.floor((ms % 3600e3) / 60e3);
  el.textContent = `Thi sau ${hh} giờ ${mm} phút`;
}

// ---------- Tổng quan ----------
function topicStats(topic) {
  const stats = get("stats", {});
  const qs = (DATA.bank[topic] || []).filter((q) => q.k);
  const seen = qs.filter((q) => stats[q.id]);
  const avg = seen.length ? seen.reduce((s, q) => s + stats[q.id].last, 0) / seen.length : 0;
  return { total: qs.length, seen: seen.length, avg };
}

function viewHome() {
  const stats = get("stats", {});
  const due = Object.values(stats).filter((s) => s.last < 1 || s.due <= Date.now()).length;
  const results = get("examResults", {});
  const cards = Object.entries(TOPICS).map(([t, info]) => {
    const s = topicStats(t);
    return h("a", { class: "card", href: `#/topic/${t}`, style: "color:inherit" },
      h("h3", {}, info.title),
      h("div", { class: "muted" }, `${s.seen}/${s.total} câu đã làm · đúng TB ${Math.round(s.avg * 100)}%`),
      h("div", { class: "bar" }, h("i", { style: `width:${(s.seen / Math.max(1, s.total)) * 100}%` })));
  });
  return h("div", {},
    h("h1", {}, "Ôn thi Nền tảng phát triển TTNT (AI1308)"),
    h("p", { class: "muted" }, "Đề thật: 50 câu checkbox (tích đúng +1/số đáp án đúng, tích sai −0,5, không âm) + 2 bài code chấm tự động, chủ đề bốc ngẫu nhiên từ các bài thực hành."),
    h("div", { class: "grid" }, ...cards),
    h("h2", {}, "Hôm nay làm gì"),
    h("div", { class: "grid" },
      h("a", { class: "card", href: "#/review", style: "color:inherit" }, h("h3", {}, "Ôn câu sai"), h("div", {}, `${due} câu đến hạn`)),
      h("a", { class: "card", href: "#/exams", style: "color:inherit" }, h("h3", {}, "Thi thử"),
        h("div", {}, `${Object.keys(results).length}/5 đề đã nộp`)),
      h("a", { class: "card", href: "#/errors", style: "color:inherit" }, h("h3", {}, "Sổ lỗi"), h("div", {}, `${get("errors", []).length} câu`))),
    h("h2", {}, "Chiến thuật tích checkbox"),
    h("div", { class: "mnemo" }, "Chỉ tích ô chắc chắn. Bỏ sót 1 ô chỉ mất một phần; tích thừa 1 ô mất nửa câu. Cẩn thận đáp án 'All the statements are correct' và các từ phóng đại: automatically, every, guarantee."),
  );
}

// ---------- Chủ đề ----------
function viewTopic(topic, tab = "tomtat") {
  const info = TOPICS[topic];
  if (!info) return h("p", {}, "Không có chủ đề này.");
  const body = h("div");
  const tabs = [["tomtat", "Tóm tắt lý thuyết"], ["hieu", "Hiểu (tương tác)"], ["nho", "Nhớ"], ["luyen", "Luyện trắc nghiệm"], ["go", "Gõ code"]];
  const bar = h("div", { class: "tabs" }, ...tabs.map(([id, label]) =>
    h("button", { class: id === tab ? "on" : "", onclick: () => (location.hash = `#/topic/${topic}/${id}`) }, label)));
  if (tab === "tomtat") body.append(renderSummary(topic));
  if (tab === "hieu") body.append(...renderVizList(topic));
  if (tab === "nho") body.append(renderMemory(topic));
  if (tab === "luyen") body.append(renderPractice((DATA.bank[topic] || []).filter((q) => q.k)));
  if (tab === "go") body.append(renderTaskList(info.groups));
  return h("div", {}, h("h1", {}, info.title), bar, body);
}

/** Đoạn `...` trong chuỗi tóm tắt hiển thị thành <code>; phần còn lại là chữ thường (không dùng innerHTML). */
function richText(text) {
  return text.split(/(`[^`]+`)/).filter(Boolean).map((part) =>
    part.startsWith("`") ? h("code", {}, part.slice(1, -1)) : document.createTextNode(part));
}

function renderSummary(topic) {
  const sum = SUMMARY[topic];
  if (!sum) return h("p", { class: "muted" }, "Chưa có tóm tắt.");
  return h("div", { class: "summary" },
    h("p", { class: "muted" }, `Nguồn: ${sum.src}`),
    h("h2", {}, "Sơ đồ minh hoạ"),
    h("div", { class: "diagrams" }, ...(DIAGRAMS[topic] || []).map(renderDiagram)),
    h("h2", {}, "Kiến thức chính"),
    ...sum.sections.map(([title, items]) => h("section", { class: "card" },
      h("h3", {}, title), h("ul", {}, ...items.map((t) => h("li", {}, ...richText(t)))))),
    h("h2", {}, "Danh sách câu lệnh (trong slide)"),
    h("table", { class: "cmds" }, h("tr", {}, h("th", {}, "Lệnh"), h("th", {}, "Ý nghĩa")),
      ...(COMMANDS[topic] || []).map(([cmd, meaning]) => h("tr", {}, h("td", {}, h("code", {}, cmd)), h("td", {}, meaning)))),
    h("h2", {}, "Lệnh trong bài code và đề thi thử"),
    h("p", { class: "muted" }, "Lệnh và cú pháp trong lời giải các bài code (phần Gõ code và 5 đề thi thử) và trong câu trắc nghiệm của đề. Cột cuối là mã bài code."),
    h("table", { class: "cmds" }, h("tr", {}, h("th", {}, "Lệnh / cú pháp"), h("th", {}, "Ý nghĩa"), h("th", {}, "Xuất hiện ở")),
      ...(EXAM_COMMANDS[topic] || []).map(([cmd, meaning, where]) =>
        h("tr", {}, h("td", {}, h("code", {}, cmd)), h("td", {}, ...richText(meaning)), h("td", { class: "muted" }, where)))));
}

/** Sơ đồ dạng chuỗi hộp nối bằng mũi tên có nhãn. */
function renderDiagram([title, nodes, note]) {
  const flow = h("div", { class: "flow" });
  nodes.forEach(([label, edge], i) => {
    flow.append(h("div", { class: "node" }, label));
    if (i < nodes.length - 1) flow.append(h("div", { class: "edge" }, h("span", {}, edge || ""), h("b", {}, "→")));
  });
  return h("section", { class: "card diagram" }, h("h3", {}, title), flow, note ? h("p", { class: "muted" }, ...richText(note)) : null);
}

function renderVizList(topic) {
  const list = VIZ.filter((v) => v.topic === topic);
  if (!list.length) return [h("p", { class: "muted" }, "Chưa có đồ hoạ cho chủ đề này.")];
  return list.map((v) => {
    const box = h("section", { class: "viz" }, h("h3", {}, v.title), h("div", { class: "lesson" }, v.lesson));
    const mount = h("div");
    box.append(mount);
    try { v.mount(mount); } catch (e) { mount.append(h("p", { class: "muted" }, `Lỗi đồ hoạ: ${e.message}`)); }
    return box;
  });
}

function renderMemory(topic) {
  const m = MEMORY[topic];
  if (!m) return h("p", {}, "Chưa có.");
  const wrap = h("div");
  if (m.mnemonics?.length) wrap.append(h("h2", {}, "Mẹo nhớ"), ...m.mnemonics.map((t) => h("div", { class: "mnemo" }, t)));
  if (m.compare?.length) {
    wrap.append(h("h2", {}, "Bảng dễ nhầm"));
    m.compare.forEach(([title, a, b, rows]) => wrap.append(h("h3", {}, title),
      h("table", { class: "cmp" }, h("tr", {}, h("th", {}, ""), h("th", {}, a), h("th", {}, b)),
        ...rows.map(([k, x, y]) => h("tr", {}, h("th", {}, k), h("td", {}, x), h("td", {}, y))))));
  }
  if (m.cards?.length) {
    wrap.append(h("h2", {}, "Flashcard (bấm để lật)"));
    wrap.append(h("div", { class: "grid" }, ...shuffle(m.cards).map(([front, back]) => {
      const card = h("div", { class: "flash" }, h("div", { class: "inner" },
        h("div", { class: "face front" }, front), h("div", { class: "face back" }, back)));
      card.addEventListener("click", () => card.classList.toggle("flipped"));
      return card;
    })));
  }
  return wrap;
}

function renderPractice(all) {
  const subs = [...new Set(all.map((q) => q.st))];
  const state = { filter: "all", sub: "", queue: [], pos: 0 };
  const area = h("div");
  const stats = get("stats", {});
  const sel = h("select", {}, h("option", { value: "all" }, "Tất cả"), h("option", { value: "new" }, "Chưa làm"),
    h("option", { value: "wrong" }, "Đã sai / chưa trọn điểm"));
  const subSel = h("select", {}, h("option", { value: "" }, "Mọi chủ đề nhỏ"), ...subs.map((s) => h("option", { value: s }, s)));
  function build() {
    const st = get("stats", {});
    state.queue = shuffle(all.filter((q) =>
      (!state.sub || q.st === state.sub) &&
      (state.filter === "all" || (state.filter === "new" && !st[q.id]) || (state.filter === "wrong" && st[q.id] && st[q.id].last < 1))));
    state.pos = 0; draw();
  }
  function draw() {
    area.replaceChildren();
    const q = state.queue[state.pos];
    if (!q) { area.append(h("p", { class: "muted" }, "Hết câu trong bộ lọc này.")); return; }
    let chosen = [];
    const seed = Math.random();
    const holder = h("div", {}, renderQuestion(q, { seed, index: `${state.pos + 1}/${state.queue.length}`, onChange: (c) => (chosen = c) }));
    const check = h("button", { class: "btn primary" }, "Kiểm tra");
    const next = h("button", { class: "btn", disabled: true }, "Câu tiếp →");
    check.addEventListener("click", () => {
      recordAttempt(q, chosen, scoreQuestion(q.a, chosen));
      holder.replaceChildren(renderQuestion(q, { seed, chosen, reveal: true, index: `${state.pos + 1}/${state.queue.length}` }));
      check.disabled = true; next.disabled = false; next.focus();
    });
    next.addEventListener("click", () => { state.pos++; draw(); });
    area.append(holder, h("div", { class: "row", style: "margin-top:10px" }, check, next));
  }
  sel.addEventListener("change", () => { state.filter = sel.value; build(); });
  subSel.addEventListener("change", () => { state.sub = subSel.value; build(); });
  build();
  const seen = all.filter((q) => stats[q.id]).length;
  return h("div", {}, h("div", { class: "row", style: "margin-bottom:12px" }, sel, subSel,
    h("span", { class: "muted" }, `${all.length} câu · đã làm ${seen}`)), area);
}

function renderTaskList(groups) {
  const tasks = DATA.tasks.filter((t) => groups.includes(t.group));
  if (!tasks.length) return h("p", { class: "muted" }, "Chủ đề này không có bài thực hành chấm tự động trên courses. Phần code của nó nằm trong câu trắc nghiệm đọc YAML/Caddyfile.");
  return h("div", {}, ...tasks.map((t) => h("div", { style: "margin-bottom:16px" }, renderTask(t, { storeKey: `task:${t.id}` }))));
}

// ---------- Định nghĩa & lệnh (tiếng Việt, chỉ từ slide + markdown) ----------
const VI_SUB = { "dinh-nghia": "Định nghĩa", lenh: "Câu lệnh" };
function viewVi(topic) {
  const topics = Object.keys(DATA.vi);
  const cur = topics.includes(topic) ? topic : topics[0];
  const bar = h("div", { class: "tabs" }, ...topics.map((t) =>
    h("button", { class: t === cur ? "on" : "", onclick: () => (location.hash = `#/dinh-nghia/${t}`) }, `${TOPICS[t]?.title || t} (${DATA.vi[t].filter((q) => q.k).length})`)));
  const list = (DATA.vi[cur] || []).filter((q) => q.k).map((q) => ({ ...q, st: VI_SUB[q.st] || q.st }));
  return h("div", {}, h("h1", {}, "Định nghĩa & câu lệnh (tiếng Việt)"),
    h("p", { class: "muted" }, "Kiến thức chỉ lấy từ slide và các file markdown (báo cáo cấu trúc đề, hướng dẫn web Git, tóm tắt Buổi 8). Chấm giống đề thật: tích đúng +1/số đáp án đúng, tích sai −0,5."),
    bar, renderPractice(list));
}

// ---------- Ôn câu sai (Leitner) ----------
function viewReview() {
  const stats = get("stats", {});
  const due = Object.entries(stats).filter(([, s]) => s.last < 1 || s.due <= Date.now())
    .sort((a, b) => a[1].box - b[1].box).map(([id]) => DATA.byId[id]).filter(Boolean);
  const wrap = h("div", {}, h("h1", {}, "Ôn câu sai"),
    h("p", { class: "muted" }, "Câu sai quay lại sau 10 phút; đúng thì giãn ra 1 giờ, 1 ngày, 3 ngày."));
  if (!due.length) { wrap.append(h("p", {}, "Không có câu nào đến hạn. Làm thêm ở tab Luyện của các chủ đề.")); return wrap; }
  let pos = 0;
  const area = h("div");
  const draw = () => {
    const q = due[pos];
    if (!q) { area.replaceChildren(h("p", {}, "Xong lượt ôn.")); return; }
    let chosen = [];
    const seed = Math.random();
    const holder = h("div", {}, renderQuestion(q, { seed, index: `${pos + 1}/${due.length}`, onChange: (c) => (chosen = c) }));
    const btn = h("button", { class: "btn primary" }, "Kiểm tra");
    btn.addEventListener("click", () => {
      if (btn.dataset.done) { pos++; draw(); return; }
      recordAttempt(q, chosen, scoreQuestion(q.a, chosen));
      holder.replaceChildren(renderQuestion(q, { seed, chosen, reveal: true }));
      btn.dataset.done = "1"; btn.textContent = "Câu tiếp →";
    });
    area.replaceChildren(holder, h("div", { style: "margin-top:10px" }, btn));
  };
  draw();
  wrap.append(area);
  return wrap;
}

// ---------- Sổ lỗi ----------
function viewErrors() {
  const errors = get("errors", []);
  const wrap = h("div", {}, h("h1", {}, "Sổ lỗi"));
  if (!errors.length) { wrap.append(h("p", { class: "muted" }, "Chưa có câu sai.")); return wrap; }
  const byTopic = {};
  errors.forEach((e) => { const q = DATA.byId[e.id]; if (q) byTopic[q.topic] = (byTopic[q.topic] || 0) + 1; });
  wrap.append(h("p", {}, Object.entries(byTopic).map(([t, n]) => `${TOPICS[t]?.title || t}: ${n}`).join(" · ")),
    h("button", { class: "btn danger", onclick: () => { if (confirm("Xoá toàn bộ sổ lỗi?")) { set("errors", []); route(); } } }, "Xoá sổ lỗi"));
  errors.slice(0, 80).forEach((e) => {
    const q = DATA.byId[e.id];
    if (q) wrap.append(h("div", { style: "margin-top:12px" }, renderQuestion(q, { seed: 0.3, chosen: e.chosen, reveal: true })));
  });
  return wrap;
}

// ---------- Thi thử ----------
function viewExams() {
  const results = get("examResults", {});
  return h("div", {}, h("h1", {}, "Thi thử: 5 đề"),
    h("p", { class: "muted" }, "Mỗi đề: 50 câu checkbox theo phân bổ chủ đề của đề thật + 2 bài code chấm trong sandbox. 180 phút, 1 câu/trang."),
    h("div", { class: "grid" }, ...DATA.exams.map((e) => {
      const r = results[e.id];
      const live = get(`exam:${e.id}`, null);
      return h("a", { class: "card", href: `#/exam/${e.id}`, style: "color:inherit" }, h("h3", {}, e.title),
        h("div", { class: "muted" }, `Bài code: ${e.tasks.map((t) => DATA.taskById[t]?.group).join(" + ")}`),
        r ? h("div", {}, `Đã nộp: ${examTotal(r).total.toFixed(2)}/10 (TN ${r.mcq.toFixed(2)}/50)`) : live ? h("div", { style: "color:var(--amber)" }, "Đang làm dở") : h("div", { class: "muted" }, "Chưa làm"));
    })));
}

let timerHandle = null;
function viewExam(n) {
  const exam = DATA.exams.find((e) => e.id === Number(n));
  if (!exam) return h("p", {}, "Không có đề này.");
  const key = `exam:${exam.id}`;
  let st = get(key, null);
  const results = get("examResults", {});
  if (!st) {
    if (results[exam.id] && !confirm("Đề này đã nộp. Làm lại từ đầu?")) return viewExamReview(exam, results[exam.id]);
    st = { start: Date.now(), answers: {}, flags: [], cur: 0, seed: Math.random() };
    set(key, st);
  }
  const total = exam.questions.length + exam.tasks.length;
  const save = () => set(key, st);
  const main = h("div");
  const side = h("div", { class: "card" });
  const timer = h("div", { class: "timer" });
  const endAt = st.start + exam.minutes * 60e3;

  function tick() {
    const ms = endAt - Date.now();
    if (ms <= 0) { clearInterval(timerHandle); submit(true); return; }
    const m = Math.floor(ms / 60e3), s = Math.floor((ms % 60e3) / 1000);
    timer.textContent = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    timer.classList.toggle("low", ms < 10 * 60e3);
  }
  function drawSide() {
    const grid = h("div", { class: "navgrid" });
    for (let i = 0; i < total; i++) {
      const isTask = i >= exam.questions.length;
      const done = isTask ? get(`examtask:${exam.id}:${exam.tasks[i - exam.questions.length]}`, {}).last : st.answers[exam.questions[i]]?.length;
      grid.append(h("button", { class: [done ? "done" : "", st.flags.includes(i) ? "flag" : "", st.cur === i ? "cur" : ""].join(" "),
        onclick: () => { st.cur = i; save(); draw(); } }, isTask ? `C${i - exam.questions.length + 1}` : i + 1));
    }
    side.replaceChildren(timer, h("p", { class: "muted", style: "font-size:13px" }, "Viền vàng: đánh dấu. Ô đậm: đã trả lời. C1, C2: bài code."), grid,
      h("button", { class: "btn primary", style: "margin-top:12px;width:100%", onclick: () => submit(false) }, "Nộp bài"));
  }
  function draw() {
    main.replaceChildren();
    const i = st.cur;
    if (i < exam.questions.length) {
      const q = DATA.byId[exam.questions[i]];
      main.append(renderQuestion(q, { seed: st.seed + i / 1000, chosen: st.answers[q.id], index: `Câu ${i + 1}/${exam.questions.length}`,
        onChange: (c) => { st.answers = { ...st.answers, [q.id]: c }; save(); drawSide(); } }));
    } else {
      const tid = exam.tasks[i - exam.questions.length];
      main.append(renderTask(DATA.taskById[tid], { storeKey: `examtask:${exam.id}:${tid}`, examMode: true, onGraded: drawSide }));
    }
    main.append(h("div", { class: "row", style: "margin-top:12px" },
      h("button", { class: "btn", disabled: i === 0, onclick: () => { st.cur--; save(); draw(); } }, "← Trước"),
      h("button", { class: "btn", onclick: () => { st.flags = st.flags.includes(i) ? st.flags.filter((x) => x !== i) : [...st.flags, i]; save(); drawSide(); } }, "Đánh dấu"),
      h("button", { class: "btn", disabled: i === total - 1, onclick: () => { st.cur++; save(); draw(); } }, "Tiếp →")));
    drawSide();
  }
  function submit(auto) {
    if (!auto && !confirm("Nộp bài? Sau khi nộp không sửa được.")) return;
    clearInterval(timerHandle);
    const per = exam.questions.map((id) => {
      const q = DATA.byId[id]; const chosen = st.answers[id] || [];
      const score = scoreQuestion(q.a, chosen);
      if (chosen.length) recordAttempt(q, chosen, score);
      return { id, chosen, score };
    });
    const tasks = exam.tasks.map((t) => ({ id: t, score: get(`examtask:${exam.id}:${t}`, {}).best ?? 0 }));
    const res = { at: Date.now(), mcq: per.reduce((s, x) => s + x.score, 0), per, tasks, seed: st.seed, minutes: Math.round((Date.now() - st.start) / 60e3) };
    set("examResults", { ...get("examResults", {}), [exam.id]: res });
    set(key, null);
    exam.tasks.forEach((t) => set(`examtask:${exam.id}:${t}`, null));
    toast(auto ? "Hết giờ, đã tự nộp." : "Đã nộp bài.");
    location.hash = `#/exam/${exam.id}/review`;
  }
  clearInterval(timerHandle);
  timerHandle = setInterval(tick, 1000);
  tick(); draw();
  return h("div", {}, h("h1", {}, exam.title), h("div", { class: "exam-layout" }, main, side));
}

function viewExamReview(exam, res) {
  if (!res) return h("p", {}, "Chưa nộp đề này.");
  const byTopic = {};
  res.per.forEach((p) => { const t = DATA.byId[p.id].topic; byTopic[t] = byTopic[t] || [0, 0]; byTopic[t][0] += p.score; byTopic[t][1]++; });
  const careful = res.per.reduce((s, p) => { const q = DATA.byId[p.id]; return s + scoreQuestion(q.a, p.chosen.filter((c) => q.a.includes(c))); }, 0);
  const wrap = h("div", {}, h("h1", {}, `${exam.title}: kết quả`),
    h("div", { class: "grid" },
      h("div", { class: "card" }, h("h3", {}, "Tổng điểm (thang 10)"), h("div", { class: "timer" }, `${examTotal(res).total.toFixed(2)} / 10`),
        h("div", { class: "muted" }, `Trắc nghiệm 60%: ${examTotal(res).mcq.toFixed(2)}/6 · Code 40%: ${examTotal(res).code.toFixed(2)}/4`)),
      h("div", { class: "card" }, h("h3", {}, "Trắc nghiệm"), h("div", { class: "timer" }, `${res.mcq.toFixed(2)} / 50`), h("div", { class: "muted" }, `${res.minutes} phút`)),
      h("div", { class: "card" }, h("h3", {}, "Nếu chỉ tích ô chắc"), h("div", {}, `Bỏ hết ô tích sai: ${careful.toFixed(2)}/50`),
        h("div", { class: "muted" }, `Tích thừa làm mất ${(careful - res.mcq).toFixed(2)} điểm`)),
      h("div", { class: "card" }, h("h3", {}, "Bài code"), ...res.tasks.map((t) => h("div", {}, `${DATA.taskById[t.id]?.title}: ${t.score}/100`)))),
    h("h2", {}, "Theo chủ đề"),
    h("table", { class: "cmp" }, ...Object.entries(byTopic).map(([t, [s, n]]) => h("tr", {}, h("th", {}, TOPICS[t].title), h("td", {}, `${s.toFixed(2)} / ${n}`)))),
    h("div", { class: "row", style: "margin:14px 0" }, h("a", { class: "btn", href: `#/exam/${exam.id}/redo` }, "Làm lại đề này")),
    h("h2", {}, "Xem lại từng câu"));
  res.per.forEach((p, i) => wrap.append(h("div", { style: "margin-bottom:10px" },
    renderQuestion(DATA.byId[p.id], { seed: res.seed + i / 1000, chosen: p.chosen, reveal: true, index: `Câu ${i + 1}` }))));
  return wrap;
}

// ---------- Định tuyến ----------
function route() {
  clearInterval(timerHandle);
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", location.hash.startsWith(a.getAttribute("href")) && a.getAttribute("href") !== "#/" || (a.getAttribute("href") === "#/" && parts[0] === "")));
  let view;
  try {
    if (parts[0] === "topic") view = viewTopic(parts[1], parts[2]);
    else if (parts[0] === "dinh-nghia") view = viewVi(parts[1]);
    else if (parts[0] === "terminal") view = h("div", {}, h("h2", {}, "Terminal luyện lệnh"), h("p", { class: "muted" }, "Gõ lệnh Linux, Git, Python như trên máy thật. Thích hợp để thử lệnh trước khi viết vào bài code."), renderTerminal({ title: "Terminal" }));
    else if (parts[0] === "review") view = viewReview();
    else if (parts[0] === "errors") view = viewErrors();
    else if (parts[0] === "exams") view = viewExams();
    else if (parts[0] === "exam" && parts[2] === "review") view = viewExamReview(DATA.exams.find((e) => e.id === Number(parts[1])), get("examResults", {})[parts[1]]);
    else if (parts[0] === "exam" && parts[2] === "redo") { set(`exam:${parts[1]}`, { start: Date.now(), answers: {}, flags: [], cur: 0, seed: Math.random() }); location.hash = `#/exam/${parts[1]}`; return; }
    else if (parts[0] === "exam") view = viewExam(parts[1]);
    else view = viewHome();
  } catch (e) {
    console.error(e);
    view = h("p", {}, `Lỗi hiển thị: ${e.message}`);
  }
  app.replaceChildren(view);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
tickCountdown();
setInterval(tickCountdown, 30e3);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch((e) => console.warn("SW", e));
load().then(route).catch((e) => app.replaceChildren(h("p", {}, `Không tải được dữ liệu: ${e.message}`)));

/** Điểm thang 10: 50 câu trắc nghiệm chiếm 60%, 2 bài code chiếm 40% (mỗi bài 20%). */
function examTotal(res) {
  const mcq = (res.mcq / 50) * 6;
  const tasks = res.tasks || [];
  const code = tasks.length ? (tasks.reduce((s, t) => s + (t.score || 0), 0) / (tasks.length * 100)) * 4 : 0;
  return { mcq, code, total: mcq + code };
}
