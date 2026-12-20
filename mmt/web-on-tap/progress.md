# Tiến độ

Đã duyệt: PLAN.md + hướng giao diện A, ngày 18/12/2026. Cập nhật lần cuối: 19/12/2026.

| Bước | Trạng thái | Ghi chú |
|---|---|---|
| 1. Khảo sát nguồn | ✅ | PLAN.md mục 1 |
| 2. PLAN + giao diện | ✅ | Chọn A — Mực giáo trình |
| 3. Trích + chuẩn hoá câu có sẵn (có đáp án) | ✅ | 1.130 câu gốc từ 4 file có đáp án; tách riêng `content/triet/review/` |
| 3d. Đối chiếu đáp án có sẵn với giáo trình + viết giải thích | ✅ | **1.130/1.130** câu có giải thích (984 có trích dẫn kiểm chứng, 146 không có trích dẫn trực tiếp). **17 câu** sửa đáp án theo giáo trình (xem `content/triet/work/report.md`) |
| 3e. 511 câu chưa có đáp án / mâu thuẫn → xác định theo giáo trình | ✅ | Đã thêm **366** câu có đủ căn cứ + trích dẫn vào kho; **145** câu còn lại loại ra (142 giáo trình không đủ căn cứ, 3 trùng phương án) |
| 4. 300 câu mới (100/chương) | ✅ | Đã thêm **348 câu** (`116` / `116` / `116`), loại **1 câu** (`c2.json#18`: trùng câu đã có) |
| 5. validate kho đề | ✅ | `npm run validate`, chạy tự động trước mỗi build — **0 lỗi**, 100% trích dẫn hợp lệ |
| 6. Tóm tắt + flashcard | ✅ | **173 điểm tóm tắt** (19 mục) + **289 flashcard**, 100% có trích dẫn kiểm chứng |
| 7. 10 đề thi thử | ✅ | `npm run gen:exams` (seed `20261218`, Node 24). 10 đề × 40 câu (`12` C1 + `16` C2 + `12` C3), dùng 371 câu khác nhau |
| 8. Web | ✅ | Đầy đủ Tóm tắt, Flashcard, Luyện chương, Thi thử 40 câu/60 phút, Kết quả, Ôn lại câu sai, Lịch sử, Sáng/Tối, điện thoại, khung trống MMT |
| 9. Chạy thử + kiểm thử | ✅ | 16/16 test Vitest pass, `tsc --noEmit` 0 lỗi, `npm run build` cập nhật `dist/` |
| 11. MMT | ✅ | 610 câu từ `content/mmt/ngan-hang-cau-hoi.md` → JSON (`npm run mmt`); 8 phần (bộ B xếp theo nội dung), 10 đề thi thử; 610/610 câu có giải thích (`content/mmt/giai-thich/`); hỗ trợ câu nhiều đáp án, câu so khớp, khối kết quả lệnh. Tóm tắt 88 mục + bảng công thức + bẫy thi (`tom-tat-kien-thuc.md` → `summary.json`), 426 flashcard (`flashcards.md` → `flashcards.json`), lọc theo ưu tiên 3; cheat sheet 9 mục (`cheat-sheet.md`) ở tab Tra cứu nhanh và dưới thẻ flashcard |
| 10. Deploy Vercel | 🟡 Sẵn sàng | `vercel.json` + `DEPLOY.md` xong; chờ bạn đăng nhập và chạy `vercel --prod` |

## Số câu trong kho (1.844 câu)

| Chương | Có sẵn (giữ key gốc) | Đáp án theo GT (sửa key + cứu no_key/mâu thuẫn) | Câu mới soạn | Tổng | Có trích dẫn GT |
|---|---:|---:|---:|---:|---:|
| 1 | 357 | 100 (4 sửa + 96 thêm) | 116 | **573** | 481 |
| 2 | 461 | 147 (7 sửa + 140 thêm) | 116 | **724** | 675 |
| 3 | 295 | 136 (6 sửa + 130 thêm) | 116 | **547** | 542 |
| **Tổng** | **1.113** | **383** (17 sửa + 366 thêm) | **348** | **1.844** | **1.698** |

## Tóm tắt & Flashcard

| Chương | Số mục | Điểm tóm tắt | Flashcard |
|---|---:|---:|---:|
| 1 | 6 | 75 | 88 |
| 2 | 8 | 38 | 79 |
| 3 | 5 | 60 | 122 |
| **Tổng** | **19** | **173** | **289** |

## Câu bị loại / chưa đưa lên web
- `content/triet/review/parse_error.json`: **50 câu** parse lỗi từ nguồn gốc (`36` docx, `9` 300cau, `3` bocauhoi, `2` sieupham) — chưa sửa tay.
- Nhóm `no_key` / `answer_conflict`: **145 câu** không đủ căn cứ trong giáo trình (142 câu) hoặc trùng phương án (3 câu).
- Câu mới soạn: **1 câu** (`c2.json#18`: trùng câu đã có với Jaccard ≥ 0,8).

## Câu sửa đáp án theo giáo trình (17 câu)
Xem danh sách đầy đủ (kèm đáp án gốc, đáp án sửa và trang PDF) trong [content/triet/work/report.md](content/triet/work/report.md).

## Lỗi đã sửa trong đợt hoàn thiện 19/12/2026
- `tools/merge-work.mjs`: khoá ID câu mới thêm tên file nguồn để không đụng khi một chương có nhiều file (`gen:<file>:<index>`).
- `tools/merge-work.mjs`: ghép `resolved` theo đúng vị trí với `no_key` + `answer_conflict` từng chương (và đánh hậu tố `~2`, `~3`, ... cho `origin[0]` bị trùng do PDF gốc đánh lại số từ `Câu 1`) — khôi phục **144 câu** thật từng bị ghi đè và sửa dứt điểm lỗi ghép nhầm giải thích/đáp án.
- `tools/merge-work.mjs`: lọc bỏ câu `resolved` có phương án trùng nhau trước khi đưa vào kho.
- `src/pages/Subject.tsx`: bỏ hardcode `<h1>Triết học Mác - Lênin</h1>`, lấy tên môn từ `SUBJECTS` trong `src/data.ts`.
- `content/triet/work/summaries/c3.json`: sửa 5 trích dẫn bị vắt qua mốc trang/chú thích cuối trang.

## Chưa làm / Chưa kiểm chứng
- **50 câu `parse_error`** chưa sửa tay để cứu vào kho.
- **Nội dung MMT** chưa soạn (chỉ giữ khung trống *"Đang phát triển"* đúng theo yêu cầu).
- **Khóa đa tab**: dùng sự kiện `storage` để đồng bộ giữa các tab, chưa có hộp thoại cảnh báo *"đang mở ở tab khác"* bằng `BroadcastChannel`.
- **Deploy Vercel**: chưa đăng nhập/deploy production (chờ bạn tự chạy theo `DEPLOY.md`).
- **Node runtime**: máy mặc định `/usr/bin/node` là v20.19.2, cần dùng Node **24.x** (đã có ở `~/.nvm/versions/node/v24.21.0`) khi chạy `npm run gen:exams` / `npm run bank`.

## Lệnh chạy lại
- Chạy web local: `cd web-on-tap && npm run dev`
- Gộp lại kho + sinh đề + kiểm tra (dùng Node 24): `cd web-on-tap && npm run bank`
- Kiểm thử & build: `cd web-on-tap && npm test && npm run build`
