// Đồ hoạ Git: ba vùng kéo thả, mô phỏng đồ thị commit, fetch vs pull.
import { h } from "../ui.js";
import { chip, dropZone, svgEl, sortIntoZones } from "./kit.js";

// ---- 1. Ba vùng: kéo thẻ file có phiên bản ----
function threeAreas(mount) {
  const state = { work: { "README.md": "v1", "app.py": "v1", "draft.txt": "v1" }, stage: { "README.md": "v1", "app.py": "v1" }, repo: { "README.md": "v1", "app.py": "v1" } };
  const log = h("div", { class: "term" });
  const say = (cmd, msg) => { log.prepend(h("div", {}, h("span", { class: "in" }, `$ ${cmd}`), h("div", {}, msg))); };
  const cols = { work: "Working tree", stage: "Staging area", repo: "Repository (HEAD)" };
  const zones = {};
  function code(f) {
    const x = state.stage[f] === undefined ? (state.work[f] ? "?" : " ") : state.stage[f] !== state.repo[f] ? (state.repo[f] ? "M" : "A") : " ";
    const y = state.stage[f] === undefined ? (state.work[f] ? "?" : " ") : state.work[f] !== state.stage[f] ? "M" : " ";
    return x + y;
  }
  function draw() {
    Object.entries(cols).forEach(([k]) => {
      const z = zones[k];
      z.querySelectorAll(".chip").forEach((c) => c.remove());
      Object.entries(state[k]).forEach(([f, v]) => {
        const c = chip(`${f} ${v}${k === "work" ? "  [" + code(f) + "]" : ""}`, { file: f, from: k });
        if (k === "work") c.addEventListener("dblclick", () => {
          const n = Number(v.slice(1)) + 1; state.work = { ...state.work, [f]: "v" + n };
          say(`echo v${n} > ${f}`, `Sửa ${f} thành v${n} trong working tree.`); draw();
        });
        z.append(c);
      });
    });
  }
  function move(c, to) {
    const f = c.dataset.file, from = c.dataset.from;
    if (from === "work" && to === "stage") { state.stage = { ...state.stage, [f]: state.work[f] }; say(`git add ${f}`, `Chụp nội dung HIỆN TẠI (${state.work[f]}) của ${f} vào staging.`); }
    else if (from === "stage" && to === "repo") { state.repo = { ...state.stage }; say(`git commit -m "..."`, "Commit lấy TOÀN BỘ staging area (không lấy working tree)."); }
    else if (from === "stage" && to === "work") {
      if (state.repo[f]) state.stage = { ...state.stage, [f]: state.repo[f] }; else { const { [f]: _, ...rest } = state.stage; state.stage = rest; }
      say(`git restore --staged ${f}`, "Bỏ stage; thay đổi vẫn còn trong working tree.");
    } else if (from === "repo" && to === "work") {
      if (!state.repo[f]) return;
      state.work = { ...state.work, [f]: state.stage[f] }; say(`git restore ${f}`, `Ghi đè working tree bằng bản trong staging (${state.stage[f]}). Thay đổi chưa commit MẤT HẲN.`);
    } else { say("(không có lệnh)", "Không có lệnh Git nào làm việc này. Thử: work→stage (add), stage→repo (commit), stage→work (restore --staged), repo→work (restore)."); }
    draw();
  }
  const row = h("div", { class: "zones", style: "grid-template-columns:repeat(3,1fr)" }, ...Object.entries(cols).map(([k, t]) => {
    zones[k] = dropZone(h("div", { class: "zone" }, h("h4", {}, t)), (c) => move(c, k));
    return zones[k];
  }));
  mount.append(h("p", { class: "muted" }, "Nháy đúp thẻ trong Working tree để sửa file (v1→v2→v3). Kéo thẻ sang vùng khác để chạy lệnh tương ứng. Mã [XY] giống git status -s."), row,
    h("button", { class: "btn", style: "margin:8px 0", onclick: () => {
      const exp = state.repo["README.md"];
      say("Đố", `README trong repo: ${exp}; trong working: ${state.work["README.md"]}. Khớp câu Practice P48: add V2, sửa V3, commit → commit lưu V2.`);
    } }, "Đối chiếu README"), log);
  draw();
}

// ---- 2. Mô phỏng đồ thị commit ----
function graphSim(mount) {
  let repo = { commits: { C0: { parents: [], x: 0, lane: 0 } }, branches: { main: "C0" }, head: "main", n: 0 };
  const hist = [];
  const svg = svgEl("svg", { width: "100%", height: "200", viewBox: "0 0 760 200" });
  const out = h("div", { class: "term" });
  const input = h("input", { placeholder: "gõ lệnh: git commit | git branch x | git switch x | git switch -c x | git merge x | git rebase x | undo" });
  const lanes = { main: 0 };
  const tip = () => repo.branches[repo.head] ?? repo.head;
  const ancestors = (id, set = new Set()) => { if (set.has(id)) return set; set.add(id); repo.commits[id].parents.forEach((p) => ancestors(p, set)); return set; };
  function newCommit(parents, laneName) {
    const id = `C${++repo.n}`;
    const x = Math.max(...parents.map((p) => repo.commits[p].x)) + 1;
    if (lanes[laneName] === undefined) lanes[laneName] = Object.keys(lanes).length;
    repo = { ...repo, commits: { ...repo.commits, [id]: { parents, x, lane: lanes[laneName] } } };
    return id;
  }
  function run(line) {
    const p = line.trim().split(/\s+/);
    const say = (t, err) => out.prepend(h("div", { class: err ? "err" : "" }, t), h("div", { class: "in" }, `$ ${line}`));
    if (line.trim() === "undo") { if (hist.length) repo = hist.pop(); draw(); return; }
    if (p[0] !== "git") return say("Chỉ hỗ trợ lệnh git trong mô phỏng này.", true);
    hist.push(repo);
    const cmd = p[1];
    if (cmd === "commit") {
      const id = newCommit([tip()], repo.head in repo.branches ? repo.head : "detached");
      if (repo.head in repo.branches) repo = { ...repo, branches: { ...repo.branches, [repo.head]: id } }; else repo = { ...repo, head: id };
      say(`Tạo ${id}; nhãn ${repo.head} trượt tới ${id}.`);
    } else if (cmd === "branch" && p[2]) {
      if (repo.branches[p[2]]) return say(`fatal: a branch named '${p[2]}' already exists`, true);
      repo = { ...repo, branches: { ...repo.branches, [p[2]]: tip() } }; say(`Dán nhãn ${p[2]} vào ${tip()}. HEAD KHÔNG đổi.`);
    } else if (cmd === "switch" || cmd === "checkout") {
      const create = p[2] === "-c" || p[2] === "-b"; const name = create ? p[3] : p[2];
      if (create) { if (repo.branches[name]) return say(`fatal: '${name}' already exists`, true); repo = { ...repo, branches: { ...repo.branches, [name]: tip() } }; }
      if (repo.branches[name]) { repo = { ...repo, head: name }; say(`HEAD → ${name}. Working tree đổi theo snapshot ${repo.branches[name]}.`); }
      else if (repo.commits[name]) { repo = { ...repo, head: name }; say(`Detached HEAD tại ${name}.`); }
      else say(`error: pathspec '${name}' did not match`, true);
    } else if (cmd === "merge" && repo.branches[p[2]]) {
      const other = repo.branches[p[2]], cur = tip();
      if (ancestors(cur).has(other)) say("Already up to date.");
      else if (ancestors(other).has(cur)) { repo = { ...repo, branches: { ...repo.branches, [repo.head]: other } }; say(`Fast-forward: ${repo.head} trượt tới ${other}, không có commit mới.`); }
      else { const id = newCommit([cur, other], repo.head); repo = { ...repo, branches: { ...repo.branches, [repo.head]: id } }; say(`Merge made by 3-way: ${id} có 2 parent (${cur}, ${other}).`); }
    } else if (cmd === "rebase" && repo.branches[p[2]]) {
      const base = repo.branches[p[2]], cur = tip();
      const baseSet = ancestors(base);
      const mine = [...ancestors(cur)].filter((c) => !baseSet.has(c)).sort((a, b) => repo.commits[a].x - repo.commits[b].x);
      if (!mine.length) return say("Current branch is up to date.");
      let parent = base; const made = [];
      mine.forEach((c) => { parent = newCommit([parent], repo.head); made.push(`${c}→${parent}`); });
      repo = { ...repo, branches: { ...repo.branches, [repo.head]: parent } };
      say(`Rebase chép lại ${made.join(", ")}: commit MỚI, SHA khác. Commit cũ không còn nhãn nào.`);
    } else { hist.pop(); say("Lệnh chưa hỗ trợ trong mô phỏng.", true); }
    draw();
  }
  function draw() {
    svg.replaceChildren();
    const pos = (id) => ({ x: 40 + repo.commits[id].x * 70, y: 40 + repo.commits[id].lane * 46 });
    const live = new Set(Object.values(repo.branches).flatMap((b) => [...ancestors(b)]));
    if (!(repo.head in repo.branches)) ancestors(repo.head).forEach((c) => live.add(c));
    Object.entries(repo.commits).forEach(([id, c]) => c.parents.forEach((p) => {
      const a = pos(p), b = pos(id);
      svg.append(svgEl("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: live.has(id) ? "#6b717c" : "#33373e", "stroke-width": 2 }));
    }));
    Object.keys(repo.commits).forEach((id) => {
      const { x, y } = pos(id);
      svg.append(svgEl("circle", { cx: x, cy: y, r: 13, fill: live.has(id) ? "#23272e" : "#16181b", stroke: repo.commits[id].parents.length > 1 ? "#3fb9a8" : live.has(id) ? "#9a978f" : "#33373e", "stroke-width": 2 }),
        svgEl("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 10, fill: live.has(id) ? "#e6e3dc" : "#555" }, id));
    });
    const stack = {};
    Object.entries(repo.branches).forEach(([b, id]) => {
      const { x, y } = pos(id); const k = (stack[id] = (stack[id] || 0) + 1);
      const isHead = repo.head === b;
      svg.append(svgEl("text", { x: x + 18, y: y - 16 + k * 12, "font-size": 11, fill: isHead ? "#f2b134" : "#6aa6e8" }, `${b}${isHead ? " ← HEAD" : ""}`));
    });
    if (!(repo.head in repo.branches)) { const { x, y } = pos(repo.head); svg.append(svgEl("text", { x: x - 20, y: y + 30, "font-size": 11, fill: "#e5604d" }, "HEAD (detached)")); }
  }
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && input.value.trim()) { run(input.value); input.value = ""; } });
  const presets = [["Fast-forward", ["git switch -c hotfix", "git commit", "git switch main", "git merge hotfix"]],
    ["3-way merge", ["git switch -c iss53", "git commit", "git switch main", "git commit", "git merge iss53"]],
    ["Rebase", ["git switch -c experiment", "git commit", "git switch main", "git commit", "git switch experiment", "git rebase main"]]];
  mount.append(h("div", { class: "row" }, ...presets.map(([n, cmds]) => h("button", { class: "btn", onclick: () => {
    repo = { commits: { C0: { parents: [], x: 0, lane: 0 } }, branches: { main: "C0" }, head: "main", n: 0 }; Object.keys(lanes).forEach((k) => delete lanes[k]); lanes.main = 0; hist.length = 0; out.replaceChildren(); draw();
    cmds.forEach((c, i) => setTimeout(() => run(c), 500 * (i + 1)));
  } }, `Xem: ${n}`))), svg, h("div", { class: "term" }, input), out);
  draw();
}

// ---- 3. fetch vs pull và vị trí lệnh ----
function whichCommand(mount) {
  sortIntoZones(mount, ["Chỉ đổi repo local / nhãn local", "Liên lạc remote"], [
    ["git commit", "Chỉ đổi repo local / nhãn local"], ["git branch -d x", "Chỉ đổi repo local / nhãn local"], ["git merge feature", "Chỉ đổi repo local / nhãn local", "merge hoàn toàn local"],
    ["git fetch", "Liên lạc remote"], ["git pull", "Liên lạc remote"], ["git push origin --delete x", "Liên lạc remote"], ["git rebase main", "Chỉ đổi repo local / nhãn local"],
    ["git clone url", "Liên lạc remote"], ["git tag -a v1.0", "Chỉ đổi repo local / nhãn local", "tag không tự push"],
  ], "origin/main chỉ di chuyển khi lệnh liên lạc remote (fetch/pull/push).");
}

export default [
  { topic: "git", title: "Ba vùng: Working tree → Staging → Repository", lesson: "Commit lấy nội dung lúc git add; restore làm mất thay đổi chưa commit.", mount: threeAreas },
  { topic: "git", title: "Đồ thị commit: gõ lệnh và xem nhãn nhánh di chuyển", lesson: "Nhánh là nhãn dán. Fast-forward không tạo commit; 3-way tạo commit 2 parent; rebase tạo commit mới.", mount: graphSim },
  { topic: "git", title: "Lệnh nào liên lạc remote?", lesson: "Branch, merge, rebase, tag là thao tác local.", mount: whichCommand },
];
