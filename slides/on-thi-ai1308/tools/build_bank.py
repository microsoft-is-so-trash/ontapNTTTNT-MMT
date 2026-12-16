"""Sinh data/questions/*.json từ tools/bank/*.py và kiểm tra dữ liệu."""
import importlib.util, json, sys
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


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta = []
    for path in sorted((ROOT / "tools" / "bank").glob("*.py")):
        mod = load(path)
        items = convert(mod)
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
        items = convert(mod, prefix="vi-")
        (out / f"{mod.TOPIC}.json").write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
        meta.append({"topic": mod.TOPIC, "title": mod.TITLE, "count": len(items)})
        print(f"vi-{mod.TOPIC:8} {len(items)}")
    (out / "topics.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    sys.exit(main())
