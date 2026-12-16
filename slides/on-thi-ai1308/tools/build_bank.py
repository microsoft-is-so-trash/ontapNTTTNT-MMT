"""Sinh data/questions/*.json từ tools/bank/*.py và kiểm tra dữ liệu."""
import importlib.util, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "web" / "data" / "questions"
LETTERS = "abcdefgh"
# Câu vượt phạm vi slide (nguồn sách TLCL/Pro Git/Docker Deep Dive hoặc nội dung không có trong slide) — bị loại.
EXCLUDE = set(json.loads((ROOT / "tools" / "out_of_slides.json").read_text()))


def load(path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def convert(mod, prefix=""):
    items = []
    for i, row in enumerate(mod.Q, 1):
        st, src, q, opts, ans, expl, *rest = row
        idx = [LETTERS.index(ch) for ch in ans]
        if not src or not opts or any(j >= len(opts) for j in idx) or not idx:
            raise ValueError(f"{mod.TOPIC} câu {i} lỗi dữ liệu: {q[:50]}")
        item = {"id": f"{prefix}{mod.TOPIC}-{i:03d}", "topic": mod.TOPIC, "st": st, "q": q,
                "o": opts, "a": idx, "e": expl, "s": src}
        if rest and rest[0]:
            item["c"] = rest[0]
        if item["id"] not in EXCLUDE:
            items.append(item)
    return items


def vi_group(q):
    """Phần tiếng Việt chỉ có 2 dạng (định nghĩa / lệnh): chia nhỏ thêm theo cụm 10 trang slide = một mảng kiến thức."""
    m = re.match(r"(.*?) tr\.(\d+)", q["s"])
    return (q["st"], m.group(1), int(m.group(2)) // 10) if m else (q["st"], q["s"])


def mark_core(items, per_type=3, key=lambda q: q["st"]):
    """Đánh dấu k=1 cho tối đa 3 câu cô đọng, quan trọng nhất mỗi dạng (st): ưu tiên câu dạng đề MidTerm/Practice,
    rồi câu nhiều đáp án đúng (bao nhiều ý hơn), giữ thứ tự slide. Trang ôn chủ đề chỉ hiện câu k=1; đề thi dùng cả bộ."""
    by_type = {}
    for i, q in enumerate(items):
        by_type.setdefault(key(q), []).append((i, q))
    core = set()
    for rows in by_type.values():
        rows.sort(key=lambda r: (0 if ("MidTerm" in r[1]["s"] or "Practice" in r[1]["s"]) else 1, -len(r[1]["a"]), r[0]))
        core.update(i for i, _ in rows[:per_type])
    return [{**q, "k": 1} if i in core else q for i, q in enumerate(items)]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta = []
    for path in sorted((ROOT / "tools" / "bank").glob("*.py")):
        mod = load(path)
        items = mark_core(convert(mod))
        (OUT / f"{mod.TOPIC}.json").write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
        meta.append({"topic": mod.TOPIC, "title": mod.TITLE, "count": len(items)})
        print(f"{mod.TOPIC:8} {len(items)}")
    build_vi()
    (ROOT / "web" / "data" / "topics.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")


def build_vi():
    """Phần 'Định nghĩa & lệnh' tiếng Việt: chỉ lấy từ slide + file markdown (trừ kế hoạch ôn thi)."""
    out = ROOT / "web" / "data" / "vi"
    out.mkdir(parents=True, exist_ok=True)
    meta = []
    for path in sorted((ROOT / "tools" / "bank_vi").glob("*.py")):
        mod = load(path)
        items = mark_core(convert(mod, prefix="vi-"), key=vi_group)
        (out / f"{mod.TOPIC}.json").write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
        meta.append({"topic": mod.TOPIC, "title": mod.TITLE, "count": len(items)})
        print(f"vi-{mod.TOPIC:8} {len(items)}")
    (out / "topics.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    sys.exit(main())
