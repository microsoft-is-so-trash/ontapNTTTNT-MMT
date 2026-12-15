// Đồ hoạ Linux: điều hướng cd, glob, bit quyền + umask, hard/symlink, pipe.
import { h } from "../ui.js";
import { orderSteps } from "./kit.js";

const TREE = ["/", "/home", "/home/lee", "/home/lee/projects", "/home/lee/projects/demo", "/home/lee/projects/web", "/home/lee/docs", "/tmp", "/var", "/var/log", "/etc"];

function resolve(cwd, prev, arg) {
  if (arg === undefined || arg === "~") return "/home/lee";
  if (arg === "-") return prev;
  const parts = (arg.startsWith("/") ? [] : cwd.split("/").filter(Boolean));
  for (const seg of arg.replace(/^~/, "/home/lee").split("/").filter(Boolean)) {
    if (seg === ".") continue;
    if (seg === "..") parts.pop(); else parts.push(seg);
  }
  return "/" + parts.join("/");
}

function navigator(mount) {
  let cwd = "/home/lee/projects/demo", prev = "/tmp";
  const tree = h("pre");
  const out = h("div", { class: "term" });
  const input = h("input", { placeholder: "cd .. | cd - | cd ./demo/.. | cd /var/log | pwd" });
  const draw = () => { tree.replaceChildren(...TREE.map((p) => h("div", { style: p === cwd ? "color:var(--amber);font-weight:600" : "" },
    `${"  ".repeat(p === "/" ? 0 : p.split("/").length - 1)}${p === "/" ? "/" : p.split("/").pop() + "/"}${p === cwd ? "   ← bạn đang ở đây" : ""}`))); };
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const [cmd, arg] = input.value.trim().split(/\s+/);
    out.prepend(h("div", { class: "in" }, `$ ${input.value}`));
    if (cmd === "pwd") out.firstChild.after(h("div", {}, cwd));
    else if (cmd === "cd") {
      const next = resolve(cwd, prev, arg);
      if (!TREE.includes(next)) out.firstChild.after(h("div", { class: "err" }, `cd: ${arg}: No such file or directory`));
      else { if (arg === "-") out.firstChild.after(h("div", {}, next)); prev = cwd; cwd = next; }
    } else out.firstChild.after(h("div", { class: "err" }, "Chỉ hỗ trợ cd và pwd."));
    input.value = ""; draw();
  });
  mount.append(tree, h("div", { class: "term" }, input), out);
  draw();
}

function globToRegex(g) {
  let re = "^";
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else if (c === "[") {
      const end = g.indexOf("]", i + 2); if (end < 0) { re += "\\["; continue; }
      let body = g.slice(i + 1, end);
      if (body.startsWith("!")) body = "^" + body.slice(1);
      body = body.replace(/\[:upper:\]/g, "A-Z").replace(/\[:lower:\]/g, "a-z").replace(/\[:digit:\]/g, "0-9").replace(/\[:alpha:\]/g, "A-Za-z");
      re += `[${body}]`; i = end;
    } else re += c.replace(/[.+^${}()|\\]/g, "\\$&");
  }
  return new RegExp(re + "$");
}
function globTester(mount) {
  const files = ["a.txt", "b.txt", "A.txt", "notes.txt", ".txt", ".env", "data1.csv", "data10.csv", "data2.csv", "Report.md", "2024.log", "backup.tar.gz"];
  const input = h("input", { type: "text", value: "[!ab]*.txt", style: "width:240px" });
  const list = h("div");
  const draw = () => {
    let re; try { re = globToRegex(input.value); } catch { return; }
    list.replaceChildren(...files.map((f) => {
      const hidden = f.startsWith(".") && !input.value.startsWith(".");
      const m = !hidden && re.test(f);
      return h("span", { class: `chip ${m ? "hl" : ""}`, style: m ? "" : "opacity:.45" }, f);
    }));
  };
  input.addEventListener("input", draw);
  mount.append(h("div", { class: "row" }, h("span", { class: "mono" }, "ls"), input,
    ...["[!ab]*.txt", "data?.csv", "*.txt", ".[!.]*", "[[:upper:]]*", "[[:digit:]]*"].map((p) => h("button", { class: "btn", onclick: () => { input.value = p; draw(); } }, p))),
    h("p", { class: "muted" }, "File sáng = khớp. File ẩn (bắt đầu bằng .) chỉ khớp khi mẫu bắt đầu bằng dấu chấm. Glob phân biệt hoa thường."), list);
  draw();
}

function permGrid(mount) {
  let bits = [[1, 1, 0], [1, 0, 0], [0, 0, 0]];
  const label = h("div", { class: "mono", style: "font-size:20px;margin:8px 0" });
  const grid = h("div", { class: "bits" });
  const cmd = h("input", { type: "text", placeholder: "chmod u+x,g+w,o=r  hoặc  chmod 754", style: "width:300px" });
  const umask = h("input", { type: "text", value: "022", style: "width:70px" });
  const umaskOut = h("span", { class: "mono" });
  const octal = () => bits.map((r) => r[0] * 4 + r[1] * 2 + r[2]).join("");
  const str = () => bits.map((r) => (r[0] ? "r" : "-") + (r[1] ? "w" : "-") + (r[2] ? "x" : "-")).join("");
  function draw() {
    grid.replaceChildren(h("span"), ...["r (4)", "w (2)", "x (1)"].map((t) => h("span", { class: "muted mono", style: "text-align:center" }, t)));
    ["user", "group", "other"].forEach((who, i) => {
      grid.append(h("span", { class: "mono" }, who), ...[0, 1, 2].map((j) => h("button", { class: bits[i][j] ? "on" : "", onclick: () => {
        bits = bits.map((r, a) => r.map((b, c) => (a === i && c === j ? 1 - b : b))); draw(); } }, "rwx"[j])));
    });
    label.textContent = `-${str()}   =   ${octal()}`;
    const u = umask.value.padStart(3, "0").slice(-3).split("").map(Number);
    const apply = (base) => base.map((b, i) => b & ~u[i]).join("");
    umaskOut.textContent = `file mới: ${apply([6, 6, 6])}   thư mục mới: ${apply([7, 7, 7])}`;
  }
  function applyCmd() {
    const m = cmd.value.trim().replace(/^chmod\s+/, "");
    if (/^[0-7]{3}$/.test(m)) { bits = m.split("").map((d) => [(d >> 2) & 1, (d >> 1) & 1, d & 1].map(Number)); draw(); return; }
    let next = bits.map((r) => [...r]);
    for (const part of m.split(",")) {
      const mm = part.match(/^([ugoa]*)([+\-=])([rwx]*)$/); if (!mm) return;
      const who = (mm[1] || "a").replace("a", "ugo");
      const set = [mm[3].includes("r"), mm[3].includes("w"), mm[3].includes("x")];
      [..."ugo"].forEach((w, i) => { if (!who.includes(w)) return;
        next[i] = next[i].map((b, j) => (mm[2] === "+" ? (set[j] ? 1 : b) : mm[2] === "-" ? (set[j] ? 0 : b) : set[j] ? 1 : 0)); });
    }
    bits = next; draw();
  }
  cmd.addEventListener("keydown", (e) => e.key === "Enter" && applyCmd());
  umask.addEventListener("input", draw);
  mount.append(grid, label, h("div", { class: "row" }, cmd, h("button", { class: "btn", onclick: applyCmd }, "Áp dụng")),
    h("div", { class: "row", style: "margin-top:10px" }, h("span", {}, "umask"), umask, umaskOut),
    h("p", { class: "muted" }, "Thử: bấm 640 rồi gõ u+x,g+w,o=r → 764 (Practice P14). Bấm 664 rồi go-w, rồi u+x → 744."));
  draw();
}

function links(mount) {
  let state = { original: true, hard: true, sym: true };
  const box = h("div");
  const draw = () => {
    const inodeAlive = state.original || state.hard;
    box.replaceChildren(
      h("div", { class: "flow" },
        state.original ? h("div", { class: "node" }, "notes.txt", h("br"), h("small", {}, "inode 1342")) : h("div", { class: "node fail" }, "notes.txt (đã xoá)"),
        state.hard ? h("div", { class: `node ${inodeAlive ? "okn" : ""}` }, "hard.txt", h("br"), h("small", {}, "inode 1342 → vẫn đọc được")) : null,
        state.sym ? h("div", { class: `node ${state.original ? "okn" : "fail"}` }, "soft.txt → notes.txt", h("br"), h("small", {}, state.original ? "trỏ tới đường dẫn" : "LINK HỎNG")) : null,
        h("div", { class: "node" }, `Dữ liệu inode 1342: ${inodeAlive ? "còn" : "đã giải phóng"}`, h("br"), h("small", {}, `số link: ${(state.original ? 1 : 0) + (state.hard ? 1 : 0)}`))),
      h("div", { class: "row", style: "margin-top:10px" },
        h("button", { class: "btn danger", disabled: !state.original, onclick: () => { state = { ...state, original: false }; draw(); } }, "rm notes.txt"),
        h("button", { class: "btn danger", disabled: !state.hard, onclick: () => { state = { ...state, hard: false }; draw(); } }, "rm hard.txt"),
        h("button", { class: "btn", onclick: () => { state = { original: true, hard: true, sym: true }; draw(); } }, "Làm lại")));
  };
  mount.append(h("pre", {}, "ln notes.txt hard.txt\nln -s notes.txt soft.txt"), box);
  draw();
}

function pipeOrder(mount) {
  orderSteps(mount, ["cat access.log", "grep ERROR", "sort", "uniq -c", "sort -nr", "head -n 3"],
    "Đếm 3 lỗi xuất hiện nhiều nhất: uniq chỉ gộp dòng trùng LIỀN KỀ nên phải sort trước; sort -nr để xếp số giảm dần.");
}

export default [
  { topic: "linux", title: "Đi trong cây thư mục bằng cd", lesson: "Đường dẫn tương đối tính từ thư mục hiện tại; cd - quay lại thư mục trước (MidTerm Q40, Practice P4).", mount: navigator },
  { topic: "linux", title: "Thử mẫu glob", lesson: "[!ab] phân biệt hoa thường; * không khớp file ẩn (MidTerm Q24).", mount: globTester },
  { topic: "linux", title: "Bảng bit quyền rwx và umask", lesson: "Bấm bit để thấy số bát phân; gõ chmod dạng chữ để thấy thay đổi.", mount: permGrid },
  { topic: "linux", title: "Hard link vs symbolic link", lesson: "Hard link dùng chung inode; symlink chỉ là đường dẫn.", mount: links },
  { topic: "linux", title: "Xếp pipeline", lesson: "Kéo các lệnh vào đúng thứ tự.", mount: pipeOrder },
];
