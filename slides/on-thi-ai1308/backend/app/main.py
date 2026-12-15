"""Web ôn thi AI1308: phục vụ giao diện tĩnh, ngân hàng câu hỏi và bộ chấm bài code."""
from __future__ import annotations

import json
import logging
import os
from functools import lru_cache
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.grader.runner import GradeError, grade

WEB_DIR = Path(os.getenv("WEB_DIR", Path(__file__).resolve().parents[2] / "web"))
DATA_DIR = Path(os.getenv("DATA_DIR", WEB_DIR / "data"))

log = logging.getLogger("on-thi")
app = FastAPI(title="Ôn thi AI1308", version="1.0.0")


@lru_cache
def load_questions() -> dict[str, list[dict]]:
    bank = {}
    for path in sorted((DATA_DIR / "questions").glob("*.json")):
        bank[path.stem] = json.loads(path.read_text(encoding="utf-8"))
    return bank


@lru_cache
def load_tasks() -> dict[str, dict]:
    tasks = json.loads((DATA_DIR / "tasks.json").read_text(encoding="utf-8"))
    return {t["id"]: t for t in tasks}


@lru_cache
def load_exams() -> list[dict]:
    path = DATA_DIR / "exams.json"
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else []


def public_task(task: dict) -> dict:
    """Ẩn lệnh kiểm tra, chỉ để lộ tên tiêu chí như trang chấm thật."""
    return {
        **{k: v for k, v in task.items() if k not in ("checks", "solution")},
        "criteria": [c["name"] for c in task["checks"]],
        "has_solution": "solution" in task,
    }


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/api/questions")
def questions() -> dict:
    return load_questions()


@app.get("/api/tasks")
def tasks() -> list[dict]:
    return [public_task(t) for t in load_tasks().values()]


@app.get("/api/tasks/{task_id}/solution")
def task_solution(task_id: str) -> dict:
    task = load_tasks().get(task_id)
    if task is None or "solution" not in task:
        raise HTTPException(status_code=404, detail="Không có lời giải mẫu")
    return {"solution": task["solution"]}


@app.get("/api/exams")
def exams() -> list[dict]:
    return load_exams()


class GradeRequest(BaseModel):
    task_id: str = Field(min_length=1, max_length=64)
    script: str | None = Field(default=None, max_length=1_000_000)
    files: dict[str, str] | None = None


@app.post("/api/grade")
def grade_submission(req: GradeRequest) -> dict:
    task = load_tasks().get(req.task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Không tìm thấy bài")
    try:
        return grade(task, script=req.script, files=req.files)
    except GradeError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        log.exception("Lỗi khi chấm bài %s", req.task_id)
        raise HTTPException(status_code=500, detail="Lỗi bộ chấm, xem log backend") from exc


# Giao diện tĩnh (giống hệt bản deploy trên Vercel) phục vụ ở "/".
app.mount("/", StaticFiles(directory=WEB_DIR, html=True), name="web")
