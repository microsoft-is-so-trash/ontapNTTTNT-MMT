// Terminal thật chạy trên máy ảo Ubuntu (Vercel Sandbox) qua /api/term.
// Mỗi phiên sống 15 phút; thư mục hiện tại và biến export được giữ giữa các lệnh.
import { h, api, toast } from "./ui.js";

const KEY = "term:session";

export function renderTerminal({ title = "Terminal (Ubuntu thật, quyền root)", getScript = null, getFiles = null } = {}) {
  const strictRun = (s) => `cat > /tmp/sub.sh <<'__SUB_EOF__'\n${s}\n__SUB_EOF__\n(set -eE\ntrap 'rc=$?; echo; echo "✗ DỪNG Ở DÒNG $LINENO (exit $rc): $BASH_COMMAND"; echo "  → Các dòng phía dưới KHÔNG được chạy."' ERR\nsource /tmp/sub.sh)`;
  let sess = JSON.parse(sessionStorage.getItem(KEY) || "null");
  const history = [];
  let hIdx = 0;
  const screen = h("pre", { class: "term-screen" });
  const promptEl = h("span", { class: "term-prompt" });
  const input = h("input", { class: "term-input", spellcheck: "false", autocomplete: "off", placeholder: "gõ lệnh rồi Enter (vd: git init demo)" });
  const busy = (on) => { input.disabled = on; root.classList.toggle("busy", on); };
  const print = (text, cls) => { screen.append(h("span", { class: cls || "" }, text)); screen.scrollTop = screen.scrollHeight; };
  const drawPrompt = () => { promptEl.textContent = `root@sandbox:${sess?.cwd || "/work"}#`; };

  async function run(cmd, echo = cmd) {
    print(`${promptEl.textContent} ${echo}\n`, "term-cmd");
    busy(true);
    try {
      const r = await api("api/term", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: sess?.id, cwd: sess?.cwd, cmd }) });
      if (r.fresh && sess?.id) print("(phiên cũ đã hết hạn, đã mở máy mới, file cũ không còn)\n", "term-note");
      sess = { id: r.id, cwd: r.cwd };
      sessionStorage.setItem(KEY, JSON.stringify(sess));
      print(r.out.endsWith("\n") || !r.out ? r.out : r.out + "\n");
      if (r.code) print(`[exit ${r.code}]\n`, "term-err");
    } catch (e) {
      print(`Lỗi: ${e.message}\n`, "term-err");
    } finally { busy(false); drawPrompt(); input.focus(); }
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim()) {
      const cmd = input.value; history.push(cmd); hIdx = history.length; input.value = ""; run(cmd);
    } else if (e.key === "ArrowUp" && hIdx > 0) { input.value = history[--hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
  });

  const heredoc = (path, content) => {
    const tag = "__EOF_" + Math.random().toString(36).slice(2, 8);
    return `mkdir -p "$(dirname ${JSON.stringify(path)})" && cat > ${JSON.stringify(path)} <<'${tag}'\n${content}\n${tag}`;
  };
  const tools = h("div", { class: "row", style: "margin-top:6px" },
    getScript ? h("button", { class: "btn", onclick: () => { const s = getScript(); if (s?.trim()) run(strictRun(s), "(chạy script trong ô soạn bài — dừng ở dòng lỗi đầu tiên)"); else toast("Script đang trống."); } }, "▶ Chạy script ở terminal") : null,
    getFiles ? h("button", { class: "btn", onclick: () => {
      const f = getFiles() || {};
      const names = Object.keys(f);
      if (!names.length) return toast("Chưa có file.");
      run(names.map((p) => heredoc(p, f[p])).join("\n") + "\nls -la", `(ghi ${names.length} file vào thư mục hiện tại)`);
    } }, "⇪ Đưa file vào terminal") : null,
    h("button", { class: "btn", onclick: () => { screen.replaceChildren(); } }, "Xoá màn hình"),
    h("button", { class: "btn", onclick: async () => {
      if (sess?.id) await api("api/term", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "stop", id: sess.id }) }).catch(() => {});
      sess = null; sessionStorage.removeItem(KEY); screen.replaceChildren(); drawPrompt(); print("Đã tắt máy. Lệnh tiếp theo sẽ mở máy mới sạch.\n", "term-note");
    } }, "Máy mới (reset)"));

  const root = h("div", { class: "card term" },
    h("h4", {}, title),
    h("div", { class: "muted", style: "font-size:13px" }, "Ubuntu + bash + git + python3 + sudo. Có mạng nên pip install được. Mỗi lệnh tối đa 30 giây; máy tự tắt sau 15 phút. Lệnh tương tác (nano, vim, git commit không có -m) sẽ không chạy được."),
    screen, h("div", { class: "term-line" }, promptEl, input), tools);
  drawPrompt();
  print(sess ? "Đang dùng lại phiên trước (nếu còn hạn).\n" : "Lệnh đầu tiên mất khoảng 2-5 giây để bật máy.\n", "term-note");
  return root;
}
