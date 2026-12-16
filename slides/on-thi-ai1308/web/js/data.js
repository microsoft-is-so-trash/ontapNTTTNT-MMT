// Nạp dữ liệu từ file JSON tĩnh (chạy được cả trên Vercel lẫn bản local có backend).
import { api } from "./ui.js";

async function getJSON(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Không tải được ${path} (${res.status})`);
  return res.json();
}

export async function loadData() {
  const topics = await getJSON("data/topics.json");
  const viTopics = await getJSON("data/vi/topics.json").catch(() => []);
  const [lists, viLists, tasks, exams] = await Promise.all([
    Promise.all(topics.map((t) => getJSON(`data/questions/${t.topic}.json`))),
    Promise.all(viTopics.map((t) => getJSON(`data/vi/${t.topic}.json`))),
    getJSON("data/tasks.json"),
    getJSON("data/exams.json"),
  ]);
  const bank = Object.fromEntries(topics.map((t, i) => [t.topic, lists[i]]));
  const full = Object.fromEntries(tasks.map((t) => [t.id, t]));
  const pub = tasks.map((t) => ({ ...t, criteria: t.checks.map((c) => c.name), has_solution: "solution" in t }));
  const vi = Object.fromEntries(viTopics.map((t, i) => [t.topic, viLists[i]]));
  return { bank, vi, tasks: pub, full, exams };
}

// Python regex → JS: chỉ cần cờ m (mặc định của bộ chấm) và i.
function regexCheck(check, script, files) {
  const target = (check.file || "$script") === "$script" ? script || ""
    : check.file === "$all" ? Object.values(files || {}).join("\n") : (files || {})[check.file] || "";
  const re = new RegExp(check.pattern, "m" + ((check.flags || "").includes("i") ? "i" : ""));
  const found = re.test(target);
  return check.kind === "absent_regex" ? !found : found;
}

let backendAlive = null; // null = chưa biết

/** Chấm qua sandbox nếu có backend; nếu không (bản Vercel) thì chấm phần quét regex ngay trên trình duyệt. */
export async function gradeTask(task, script, files) {
  if (backendAlive !== false) {
    try {
      const body = task.mode === "script" ? { task_id: task.id, script } : { task_id: task.id, files };
      const res = await api("api/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      backendAlive = true;
      return { ...res, mode: "sandbox" };
    } catch (e) {
      if (backendAlive === true || !/Lỗi (40[45]|50[1-3])|Failed to fetch|NetworkError|Unexpected/.test(e.message)) throw e;
      backendAlive = false;
    }
  }
  const results = task.checks.map((c) => ({ name: c.name, passed: c.kind === "sh" ? null : regexCheck(c, script, files) }));
  const graded = results.filter((r) => r.passed !== null);
  const passed = graded.filter((r) => r.passed).length;
  return {
    results, passed, total: graded.length, mode: "static",
    score: graded.length ? Math.round((100 * passed) / graded.length) : 0,
    output: "Bản online (Vercel) không có sandbox nên chỉ chấm được các tiêu chí quét lệnh/nội dung. Các tiêu chí đánh dấu '·' cần chạy thật: dùng bản local (docker compose up) hoặc so với lời giải mẫu.",
  };
}
