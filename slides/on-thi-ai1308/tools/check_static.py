"""Kiểm tra bản tĩnh trước khi deploy: JSON hợp lệ, mọi id trong đề tồn tại, mọi file trong sw.js có thật."""
import json, re, sys
from pathlib import Path

WEB = Path(__file__).resolve().parents[1] / "web"
errors = []
topics = json.loads((WEB / "data/topics.json").read_text())
ids = set()
for t in topics:
    qs = json.loads((WEB / f"data/questions/{t['topic']}.json").read_text())
    for q in qs:
        if q["id"] in ids: errors.append(f"trùng id {q['id']}")
        ids.add(q["id"])
        if not q["a"] or max(q["a"]) >= len(q["o"]): errors.append(f"đáp án sai chỉ số {q['id']}")
for t in json.loads((WEB / "data/vi/topics.json").read_text()):
    for q in json.loads((WEB / f"data/vi/{t['topic']}.json").read_text()):
        if q["id"] in ids: errors.append(f"trùng id {q['id']}")
        ids.add(q["id"])
        if not q["a"] or max(q["a"]) >= len(q["o"]): errors.append(f"đáp án sai chỉ số {q['id']}")
tasks = {t["id"] for t in json.loads((WEB / "data/tasks.json").read_text())}
for e in json.loads((WEB / "data/exams.json").read_text()):
    errors += [f"đề {e['id']}: thiếu câu {i}" for i in e["questions"] if i not in ids]
    errors += [f"đề {e['id']}: thiếu bài {i}" for i in e["tasks"] if i not in tasks]
    if len(e["questions"]) != 50: errors.append(f"đề {e['id']} có {len(e['questions'])} câu")
sw = (WEB / "sw.js").read_text()
files = re.findall(r'"((?:js|css|data)/[^"]+)"', sw)
errors += [f"sw.js trỏ tới file không có: {f}" for f in files if not (WEB / f).exists()]
for js in WEB.rglob("*.js"):
    if js.name != "sw.js" and js.relative_to(WEB).as_posix() not in files and "/viz/" not in js.as_posix() or False:
        errors.append(f"sw.js chưa cache {js.relative_to(WEB)}")
print(f"{len(ids)} câu, {len(tasks)} bài, lỗi: {len(errors)}")
print("\n".join(errors))
sys.exit(1 if errors else 0)
