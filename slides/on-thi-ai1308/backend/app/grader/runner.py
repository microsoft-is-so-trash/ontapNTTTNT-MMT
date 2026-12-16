"""Chạy bài nộp trong một container dùng một lần rồi chấm theo từng tiêu chí.

Cách chấm mô phỏng CAAITE automatic grader:
  - lớp 1: kiểm tra trạng thái cuối bằng lệnh shell chạy trong container;
  - lớp 2: quét nội dung bài nộp bằng biểu thức chính quy (Python, ngoài container).
"""
from __future__ import annotations

import io
import os
import re
import tarfile
import time
from dataclasses import dataclass

RUNNER_IMAGE = os.getenv("RUNNER_IMAGE", "aiptit-runner:latest")
SCRIPT_TIMEOUT_S = 20
CHECK_TIMEOUT_S = 10
CONTAINER_TIMEOUT_S = 90
MAX_SUBMISSION_BYTES = 1_000_000
MAX_FILES = 40
OUTPUT_LIMIT = 6000


# Giống máy chấm thi: dòng nào lỗi thì dừng luôn, các dòng sau không chạy.
STRICT_WRAPPER = """set -eE
trap 'rc=$?; echo; echo "✗ DỪNG Ở DÒNG $LINENO (exit $rc): $BASH_COMMAND"; echo "  → Toàn bộ các dòng phía dưới KHÔNG được chạy."' ERR
source /grader/submission.sh
"""


class GradeError(Exception):
    """Lỗi hiển thị được cho người dùng."""


@dataclass(frozen=True)
class CheckResult:
    name: str
    passed: bool

    def to_dict(self) -> dict:
        return {"name": self.name, "passed": self.passed}


def _safe_path(path: str) -> str:
    clean = os.path.normpath(path.strip().lstrip("/"))
    if not clean or clean.startswith("..") or "\x00" in clean:
        raise GradeError(f"Tên file không hợp lệ: {path!r}")
    return clean


def _validate(task: dict, script: str | None, files: dict[str, str] | None) -> None:
    if task["mode"] == "script":
        if not script or not script.strip():
            raise GradeError("Bài nộp trống.")
        if len(script.encode()) > MAX_SUBMISSION_BYTES:
            raise GradeError("Script vượt quá 1 MB.")
        return
    if not files:
        raise GradeError("Chưa có file nào.")
    if len(files) > MAX_FILES:
        raise GradeError(f"Tối đa {MAX_FILES} file.")
    total = sum(len(c.encode()) for c in files.values())
    if total > MAX_SUBMISSION_BYTES:
        raise GradeError("Tổng dung lượng file vượt quá 1 MB.")


def _add_file(tar: tarfile.TarFile, path: str, content: str, mode: int = 0o644) -> None:
    data = content.encode()
    info = tarfile.TarInfo(path)
    info.size = len(data)
    info.mode = mode
    info.mtime = int(time.time())
    tar.addfile(info, io.BytesIO(data))


def _build_archive(task: dict, script: str | None, files: dict[str, str] | None) -> bytes:
    checks = [c for c in task["checks"] if c["kind"] == "sh"]
    lines = ["#!/bin/bash", "mkdir -p /work/run", "cd /work/run"]
    if task["mode"] == "script":
        lines.append(
            f"timeout {SCRIPT_TIMEOUT_S} bash /grader/strict.sh > /grader/out.txt 2>&1"
        )
        lines.append('echo "EXIT=$?" >> /grader/out.txt')
    else:
        lines.append(": > /grader/out.txt")
    lines.append("cd /work/run")
    for i, _ in enumerate(checks):
        lines.append(
            f'if (cd /work/run && timeout {CHECK_TIMEOUT_S} bash /grader/c{i}.sh) '
            f'>>/grader/check.log 2>&1; then echo "CHECK {i} PASS"; '
            f'else echo "CHECK {i} FAIL"; fi'
        )
    lines.append('echo "===OUTPUT==="')
    lines.append(f"tail -c {OUTPUT_LIMIT} /grader/out.txt")

    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode="w") as tar:
        _add_file(tar, "grader/run.sh", "\n".join(lines) + "\n", 0o755)
        for i, check in enumerate(checks):
            _add_file(tar, f"grader/c{i}.sh", check["cmd"] + "\n", 0o755)
        if task["mode"] == "script":
            _add_file(tar, "grader/submission.sh", script or "", 0o755)
            _add_file(tar, "grader/strict.sh", STRICT_WRAPPER, 0o755)
        else:
            for path, content in (files or {}).items():
                _add_file(tar, "work/run/" + _safe_path(path), content)
    return buf.getvalue()


def _run_container(archive: bytes) -> str:
    try:
        import docker  # noqa: PLC0415 - chỉ cần khi chấm
        from docker.errors import DockerException, ImageNotFound
    except ImportError as exc:  # pragma: no cover
        raise GradeError("Thiếu thư viện docker trong backend.") from exc

    try:
        client = docker.from_env()
        client.ping()
    except DockerException as exc:
        raise GradeError(
            "Không kết nối được Docker. Hãy chạy web bằng docker compose (có mount docker.sock)."
        ) from exc

    try:
        container = client.containers.create(
            RUNNER_IMAGE,
            command=["bash", "/grader/run.sh"],
            network_disabled=True,
            mem_limit="384m",
            nano_cpus=1_000_000_000,
            pids_limit=256,
            cap_drop=["ALL"],
            cap_add=["CHOWN", "FOWNER", "DAC_OVERRIDE", "SETUID", "SETGID", "FSETID", "KILL"],
            security_opt=["no-new-privileges"],
            working_dir="/work/run",
        )
    except ImageNotFound as exc:
        raise GradeError(
            f"Chưa có image {RUNNER_IMAGE}. Chạy: docker compose build runner"
        ) from exc

    try:
        container.put_archive("/", archive)
        container.start()
        container.wait(timeout=CONTAINER_TIMEOUT_S)
        return container.logs(stdout=True, stderr=True).decode(errors="replace")
    except Exception as exc:  # timeout hoặc lỗi Docker
        raise GradeError(f"Chấm bài thất bại: {exc}") from exc
    finally:
        try:
            container.remove(force=True)
        except Exception:  # noqa: BLE001 - dọn dẹp, không che lỗi chính
            pass


def _regex_target(check: dict, script: str | None, files: dict[str, str] | None) -> str:
    target = check.get("file", "$script")
    if target == "$script":
        return script or ""
    if target == "$all":
        return "\n".join((files or {}).values()) + "\n" + (script or "")
    return (files or {}).get(target, "")


def grade(task: dict, script: str | None = None, files: dict[str, str] | None = None) -> dict:
    _validate(task, script, files)
    files = {_safe_path(p): c for p, c in (files or {}).items()}

    sh_checks = [c for c in task["checks"] if c["kind"] == "sh"]
    output = ""
    sh_results: list[bool] = []
    if sh_checks:
        logs = _run_container(_build_archive(task, script, files))
        status = dict(re.findall(r"^CHECK (\d+) (PASS|FAIL)$", logs, re.M))
        sh_results = [status.get(str(i)) == "PASS" for i in range(len(sh_checks))]
        output = logs.split("===OUTPUT===", 1)[-1].strip() if "===OUTPUT===" in logs else logs

    # Dòng lỗi và mọi dòng sau nó coi như không tồn tại: tiêu chí quét lệnh chỉ đọc phần đã chạy được.
    stop = re.search(r"DỪNG Ở DÒNG (\d+)", output)
    if task["mode"] == "script" and stop and script:
        script = "\n".join(script.split("\n")[: int(stop.group(1)) - 1])

    results: list[CheckResult] = []
    sh_iter = iter(sh_results)
    for check in task["checks"]:
        if check["kind"] == "sh":
            results.append(CheckResult(check["name"], next(sh_iter)))
            continue
        flags = re.M | (re.I if "i" in check.get("flags", "") else 0)
        found = re.search(check["pattern"], _regex_target(check, script, files), flags) is not None
        passed = not found if check["kind"] == "absent_regex" else found
        results.append(CheckResult(check["name"], passed))

    passed = sum(r.passed for r in results)
    return {
        "results": [r.to_dict() for r in results],
        "passed": passed,
        "total": len(results),
        "score": round(100 * passed / len(results)) if results else 0,
        "output": output,
    }
