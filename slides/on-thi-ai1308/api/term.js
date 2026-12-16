// Terminal thật: mỗi phiên là một Vercel Sandbox (Ubuntu, quyền sudo), sống tối đa 15 phút.
import { Sandbox } from "@vercel/sandbox";
import { createSandbox } from "../lib/create-sandbox.js";

const SESSION_MS = 15 * 60_000;
const CMD_TIMEOUT_S = 30;
const MAX_CMD = 20_000;
const OUT_LIMIT = 20_000;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ detail: "Chỉ nhận POST." });
  const { id, cmd, cwd = "/work", action } = req.body || {};
  try {
    if (action === "stop") {
      if (id) await (await Sandbox.get({ name: String(id) })).delete().catch(() => {});
      return res.status(200).json({ ok: true });
    }
    if (typeof cmd !== "string" || !cmd.trim() || cmd.length > MAX_CMD) return res.status(400).json({ detail: "Lệnh trống hoặc quá dài." });
    let sb = null;
    if (id) sb = await Sandbox.get({ name: String(id) }).catch(() => null);
    if (sb && sb.status !== "running") sb = null;
    let fresh = false;
    if (!sb) {
      sb = await createSandbox(SESSION_MS);
      await sb.runCommand({ cmd: "bash", args: ["-c", "sudo mkdir -p /work && sudo git config --system safe.directory '*'"] });
      fresh = true;
    }
    const dir = fresh ? "/work" : String(cwd);
    const wrapped = `cd ${JSON.stringify(dir)} 2>/dev/null || cd /work\nsource /tmp/.envstate 2>/dev/null\n${cmd}\n__rc=$?\nexport -p > /tmp/.envstate 2>/dev/null\nprintf '\\n__CWD__%s' "$PWD"\nexit $__rc`;
    const r = await sb.runCommand({ cmd: "bash", args: ["-c", `sudo env "PATH=$PATH" HOME=/root timeout ${CMD_TIMEOUT_S} bash -c ${shq(wrapped)} 2>&1`] });
    let out = (await r.stdout()) + (await r.stderr());
    let newCwd = dir;
    const m = out.match(/\n?__CWD__(.*)$/);
    if (m) { newCwd = m[1]; out = out.slice(0, m.index); }
    if (out.length > OUT_LIMIT) out = out.slice(-OUT_LIMIT);
    return res.status(200).json({ id: sb.name, out, code: r.exitCode, cwd: newCwd, fresh });
  } catch (e) {
    console.error("term failed", e);
    return res.status(500).json({ detail: "Sandbox lỗi, thử lại sau ít giây." });
  }
}

function shq(s) { return "'" + s.replace(/'/g, "'\\''") + "'"; }
