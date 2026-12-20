# Mạng máy tính

| File | Nội dung |
|---|---|
| `ngan-hang-cau-hoi.md` | **Nguồn gốc** (sửa câu hỏi/đáp án ở đây): 610 câu gộp 2 bộ đề, giữ nguyên văn |
| `questions.json` | 610 câu theo schema chung (`src/lib/types.ts`), sinh từ file .md |
| `giai-thich/*.json` | Giải thích cho từng câu; với bộ B còn ghi câu thuộc phần nào (`{"p": phần, "g": giải thích}`) |
| `chapters.json` | Phần 1–8 theo bộ A; 314 câu bộ B (gốc không chia phần) được xếp vào 8 phần này theo nội dung |
| `exams.json` | 10 đề thi thử cố định × 40 câu (seed `20261220`) |

Sau khi sửa `ngan-hang-cau-hoi.md`, chạy:

```bash
npm run mmt
```

(= chuyển .md + giải thích → JSON, sinh lại 10 đề, validate; báo lỗi nếu câu nào thiếu giải thích). Parser: `tools/mmt/parse-mmt.mjs`.

Quy ước khi chuyển:

- `id`: `mmt-a-001` … `mmt-a-296`, `mmt-b-001` … `mmt-b-314`; `origin`: `bo-A#1.1`, `bo-B#255` (số câu trong đề gốc).
- `answer`: index 0-based; **mảng** với 17 câu nhiều đáp án (phải chọn đúng và đủ mới tính đúng).
- `answer_basis: "suggested"`: đề gốc không có đáp án, đáp án và giải thích là gợi ý.
- Xếp phần cho bộ B: công nghệ WAN (X.25, Frame Relay, ATM, ISDN, xDSL, SMDS), Token Ring/Bus, FDDI → Phần 6; thoại qua mạng gói, NGN, chuyển mạch mềm → Phần 1; MPLS → Phần 5; H.323, VoIP → Phần 3. Phần 8 (công cụ) chỉ có câu bộ A.
- Đã sửa đáp án gợi ý 2 câu: B-063 (B → A: gói MPLS lớn hơn nhiều tế bào ATM), B-259 (C → A: ghép theo giáo trình repeater/bridge/router).
- `note`: 84 câu đáp án chưa chắc chắn; câu đề gốc có 2 phương án giống hệt (chọn cái nào cũng tính đúng); câu lặp lại nguyên văn (A-079 = A-068).
- Câu so khớp: bảng "Phần 1 / Phần 2" chuyển thành dòng chữ trong `question`; kết quả lệnh giữ trong khối ``` (web hiển thị dạng chữ đều).
- `keep_order: true`: 66 câu có phương án kiểu "Cả A và B", "Tất cả đều đúng" → không xáo thứ tự phương án.
