"""Sinh 10 đề thi thử: 50 câu theo phân bổ mục 2.2 + 2 bài code khác nhóm."""
import json, random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
QUOTA = {"git": 7, "linux": 6, "docker": 8, "fastapi": 9, "cicd": 12, "cloud": 8}
N_EXAMS, MAX_USE, SEED = 10, 3, 1712


def main():
    rng = random.Random(SEED)
    bank = {t: json.loads((ROOT / f"web/data/questions/{t}.json").read_text()) for t in QUOTA}
    tasks = json.loads((ROOT / "web/data/tasks.json").read_text())
    groups = sorted({t["group"] for t in tasks})
    by_group = {g: [t["id"] for t in tasks if t["group"] == g] for g in groups}
    used = {q["id"]: 0 for qs in bank.values() for q in qs}
    exams = []
    for n in range(1, N_EXAMS + 1):
        ids = []
        for topic, k in QUOTA.items():
            pool = [q for q in bank[topic] if used[q["id"]] < MAX_USE]
            rng.shuffle(pool)
            # đề 1 và đề 10 ưu tiên câu gốc MidTerm/Practice
            pool.sort(key=lambda q: (used[q["id"]], 0 if n in (1, 10) and ("MidTerm" in q["s"] or "Practice" in q["s"]) else 1))
            for q in pool[:k]:
                used[q["id"]] += 1
                ids.append(q["id"])
        rng.shuffle(ids)
        g1, g2 = groups[(2 * n - 2) % len(groups)], groups[(2 * n - 1) % len(groups)]
        code = [by_group[g1][(n - 1) % len(by_group[g1])], by_group[g2][(n - 1) % len(by_group[g2])]]
        exams.append({"id": n, "title": f"Đề thi thử số {n}", "minutes": 180, "questions": ids, "tasks": code})
    (ROOT / "web/data/exams.json").write_text(json.dumps(exams, ensure_ascii=False, indent=1))
    print("exams:", len(exams), "max dùng lại:", max(used.values()),
          "câu chưa dùng:", sum(v == 0 for v in used.values()))
    for e in exams:
        print(e["id"], len(e["questions"]), e["tasks"])


if __name__ == "__main__":
    main()
