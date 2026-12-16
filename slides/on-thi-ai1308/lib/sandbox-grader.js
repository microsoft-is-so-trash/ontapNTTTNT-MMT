// Chấm bài trong Vercel Sandbox (máy ảo Ubuntu dùng một lần, có sudo, git, python).
// Cùng cách chấm với backend/app/grader/runner.py: kiểm tra bằng lệnh shell + quét regex.
import path from "node:path";
import { createSandbox } from "./create-sandbox.js";
import TASKS from "../web/data/tasks.json" with { type: "json" };

const G = "/tmp/grader";
const SCRIPT_TIMEOUT_S = 20;
const CHECK_TIMEOUT_S = 10;
const OUTPUT_LIMIT = 6000;
const MAX_BYTES = 1_000_000;
const MAX_FILES = 40;
// Giống máy chấm thi: dòng nào lỗi thì dừng luôn, các dòng sau không chạy.
export const STRICT_WRAPPER = (file) => `set -eE
trap 'rc=$?; echo; echo "✗ DỪNG Ở DÒNG $LINENO (exit $rc): $BASH_COMMAND"; echo "  → Toàn bộ các dòng phía dưới KHÔNG được chạy."' ERR
source ${file}
`;
const PY_DEPS = "fastapi 'uvicorn[standard]' pydantic pydantic-settings python-dotenv httpx pyyaml";

export class GradeError extends Error {}

const taskMap = new Map(TASKS.map((t) => [t.id, t]));
export function loadTasks() {
  return taskMap;
}

function safePath(p) {
  const clean = path.posix.normalize(String(p).trim().replace(/^\/+/, ""));
  if (!clean || clean === "." || clean.startsWith("..") || clean.includes("\0")) throw new GradeError(`Tên file không hợp lệ: ${p}`);
  return clean;
}

function validate(task, script, files) {
  if (task.mode === "script") {
    if (typeof script !== "string" || !script.trim()) throw new GradeError("Bài nộp trống.");
    if (Buffer.byteLength(script) > MAX_BYTES) throw new GradeError("Script vượt quá 1 MB.");
    return;
  }
  if (!files || typeof files !== "object" || !Object.keys(files).length) throw new GradeError("Chưa có file nào.");
  if (Object.keys(files).length > MAX_FILES) throw new GradeError(`Tối đa ${MAX_FILES} file.`);
  const total = Object.values(files).reduce((s, c) => s + Buffer.byteLength(String(c)), 0);
  if (total > MAX_BYTES) throw new GradeError("Tổng dung lượng file vượt quá 1 MB.");
}

function buildRunScript(task, shChecks) {
  const needPy = task.mode === "files" || /uvicorn|python|pip/.test(JSON.stringify(task.checks));
  const lines = ["#!/bin/bash", "export HOME=/root", "git config --system safe.directory '*' 2>/dev/null"];
  if (needPy) lines.push(`pip install -q --root-user-action=ignore ${PY_DEPS} >/dev/null 2>&1`);
  lines.push("rm -rf /work/run && mkdir -p /work/run", `cp -a ${G}/work/. /work/run/ 2>/dev/null`, "cd /work/run");
  if (task.mode === "script") {
    lines.push(`timeout ${SCRIPT_TIMEOUT_S} bash ${G}/strict.sh > ${G}/out.txt 2>&1`, `echo "EXIT=$?" >> ${G}/out.txt`);
  } else {
    lines.push(`: > ${G}/out.txt`);
  }
  shChecks.forEach((_, i) => lines.push(
    `if (cd /work/run && timeout ${CHECK_TIMEOUT_S} bash ${G}/c${i}.sh) >>${G}/check.log 2>&1; then echo "CHECK ${i} PASS"; else echo "CHECK ${i} FAIL"; fi`));
  lines.push('echo "===OUTPUT==="', `tail -c ${OUTPUT_LIMIT} ${G}/out.txt`);
  return lines.join("\n") + "\n";
}

function regexTarget(check, script, files) {
  const t = check.file || "$script";
  if (t === "$script") return script || "";
  if (t === "$all") return Object.values(files || {}).join("\n") + "\n" + (script || "");
  return (files || {})[t] || "";
}

async function runInSandbox(task, script, files, shChecks) {
  const sb = await createSandbox(120_000);
  try {
    const writes = [
      { path: `${G}/run.sh`, content: Buffer.from(buildRunScript(task, shChecks)) },
      ...shChecks.map((c, i) => ({ path: `${G}/c${i}.sh`, content: Buffer.from(c.cmd + "\n") })),
    ];
    if (task.mode === "script") writes.push({ path: `${G}/submission.sh`, content: Buffer.from(script) }, { path: `${G}/strict.sh`, content: Buffer.from(STRICT_WRAPPER(`${G}/submission.sh`)) });
    else for (const [p, c] of Object.entries(files)) writes.push({ path: `${G}/work/${p}`, content: Buffer.from(String(c)) });
    await sb.writeFiles(writes);
    const r = await sb.runCommand({ cmd: "bash", args: ["-c", `sudo env "PATH=$PATH" bash ${G}/run.sh`] });
    return (await r.stdout()) + (await r.stderr());
  } finally {
    await sb.delete().catch(() => sb.stop().catch(() => {}));
  }
}

export async function grade(task, script, files) {
  validate(task, script, files);
  const cleanFiles = files ? Object.fromEntries(Object.entries(files).map(([p, c]) => [safePath(p), String(c)])) : null;
  const shChecks = task.checks.filter((c) => c.kind === "sh");
  let output = "";
  let shResults = [];
  if (shChecks.length) {
    const logs = await runInSandbox(task, script, cleanFiles, shChecks);
    const status = Object.fromEntries([...logs.matchAll(/^CHECK (\d+) (PASS|FAIL)$/gm)].map((m) => [m[1], m[2]]));
    shResults = shChecks.map((_, i) => status[i] === "PASS");
    output = logs.includes("===OUTPUT===") ? logs.split("===OUTPUT===").slice(1).join("").trim() : logs;
  }
  // Dòng lỗi và mọi dòng sau nó coi như không tồn tại: tiêu chí quét lệnh chỉ đọc phần đã chạy được.
  const stop = /DỪNG Ở DÒNG (\d+)/.exec(output);
  const ranScript = task.mode === "script" && stop ? script.split("\n").slice(0, Number(stop[1]) - 1).join("\n") : script;
  let k = 0;
  const results = task.checks.map((c) => {
    if (c.kind === "sh") return { name: c.name, passed: shResults[k++] };
    const re = new RegExp(c.pattern, "m" + ((c.flags || "").includes("i") ? "i" : ""));
    const found = re.test(regexTarget(c, ranScript, cleanFiles));
    return { name: c.name, passed: c.kind === "absent_regex" ? !found : found };
  });
  const passed = results.filter((r) => r.passed).length;
  return { results, passed, total: results.length, score: results.length ? Math.round((100 * passed) / results.length) : 0, output };
}
