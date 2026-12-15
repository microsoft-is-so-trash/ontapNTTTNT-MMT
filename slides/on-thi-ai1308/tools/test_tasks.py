"""Chạy lời giải mẫu của mọi bài qua bộ chấm; mọi tiêu chí phải Passed."""
import json, sys
from pathlib import Path
from app.grader.runner import grade

tasks = json.loads(Path(sys.argv[1]).read_text())
bad = 0
for t in tasks:
    sol = t["solution"]
    r = grade(t, script=sol) if t["mode"] == "script" else grade(t, files=sol)
    fails = [x["name"] for x in r["results"] if not x["passed"]]
    print(f'{t["id"]:12} {r["passed"]}/{r["total"]}', "FAIL:" if fails else "", fails or "")
    if fails: bad += 1; print(r["output"][-800:])
    # bài nộp trống/sai phải không đạt hết
    w = grade(t, script="echo hi") if t["mode"] == "script" else grade(t, files={"x.txt": "x"})
    if w["passed"] == w["total"]: print("  !! bài sai vẫn đạt hết"); bad += 1
sys.exit(bad)
