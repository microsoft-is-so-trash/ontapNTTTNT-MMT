# PLAN — Web ôn tập Triết học Mác - Lênin (+ khung Mạng máy tính)

> Lập theo [PROMPT-web-on-tap-Triet-MMT.md](../PROMPT-web-on-tap-Triet-MMT.md), bước 1–2. Ngày 18/12/2026.
> Trạng thái: **chờ duyệt** (kiến trúc + 4 quyết định ở mục 6 + chọn hướng giao diện ở mục 7).

---

## 1. Kết quả khảo sát nguồn (bước 1)

### 1.1 Giáo trình (nguồn chuẩn)
| File | Ghi chú |
|---|---|
| `Triết/780897357-...md` | 21.519 dòng, **có mốc trang** `<!-- Trang N -->` (trang 1–495) → trích dẫn được theo trang. Không có heading markdown; chương bắt đầu ở dòng 244 (Ch.1), 4803 (Ch.2), 12117 (Ch.3). Từ dòng ~21353 là mục lục/phụ lục. |
| `Triết/780897357-...pdf` | 495 trang, có lớp chữ. Dùng đối chiếu khi bản .md lỗi chữ. |

### 1.2 Tài liệu tóm tắt
| File | Thực chất |
|---|---|
| `So-do-tu-duy-mon-triet-hoc.pdf` (19 tr.) | Sơ đồ tư duy đúng cấu trúc giáo trình, có lớp chữ (bố cục cột, cần đọc kèm ảnh trang). Nguồn chính cho phần Tóm tắt + Flashcard. |
| `Siêu phẩm (1).pdf` (112 tr.) | **Không phải tóm tắt** — là ngân hàng câu hỏi (xem 1.3). |

### 1.3 Câu hỏi có sẵn

| File | Số câu | Chia chương | Đáp án đánh dấu bằng | Ghi chú |
|---|---|---|---|---|
| `300 CÂU HỎI ...pdf` | 297 | Không (theo thứ tự nội dung) | `(b)` cuối phương án đúng | Phương án viết thường a–d, có câu chỉ 3 phương án |
| `Bộ câu hỏi trắc nghiệm Triết học.pdf` | ~263 | Theo **Tuần 1–8** | **Chữ đỏ** (đọc được qua font màu `#ff0000`) | Nguồn của trường khác (Studocu), có watermark tên + email người tải |
| `Trắc nghiệm.docx` | 220 (40/80/100) | Chương I/II/III | Dòng `ĐÁP ÁN: X` | Số dòng đáp án ở Ch.2/Ch.3 lệch số câu → parse kỹ |
| `Siêu phẩm (1).pdf` | ~507 (167/155/185) | Chương 1/2/3 | **Bảng "GỢI Ý ĐÁP ÁN"** cuối mỗi chương | Bảng có lỗi in (vd "Câu 167" thay cho 157); đánh số có chỗ nhảy cóc. Watermark email người tải |
| `chuong 1/2/3.pdf` | 80 / 120 / 200 | Có | **Không có đáp án** | Chỉ ~12/392 câu trùng với file có đáp án |
| `de so 1–5.pdf` | 50 × 5 | Trộn | **Không có đáp án** | 10–21 câu mỗi đề trùng với `chuong*.pdf` |

**Ước lượng:** ~1.576 câu khác nhau (so khớp chính xác sau chuẩn hoá); gộp trùng gần đúng sẽ còn khoảng 1.300–1.500. Cộng 300 câu mới → kho đề **~1.600–1.800 câu**.

**Phát hiện quan trọng:** khoảng **640 câu** (chuong 1–3 + de so 1–5) **không có đáp án** ở đâu cả. Đáp án cho nhóm này phải tự xác định từ giáo trình → xem quyết định Q1.

---

## 2. Kiến trúc

**Stack:** Vite + Preact + TypeScript, build ra web tĩnh. Không backend, không database, không biến môi trường.
Lý do: nhẹ (~10 KB runtime), deploy Vercel không có điểm hỏng, component hoá được các màn làm bài/kết quả. Preact dùng API giống React nên dễ sửa sau này.

- **Router:** hash router (`/#/triet/thi-thu/3`) → tải lại trang ở route con không bao giờ 404, kể cả mở file local.
- **Dữ liệu:** JSON trong `content/`, nạp bằng `import()` động theo môn → Vite đóng thành chunk **có hash trong tên**. Mỗi lần sửa đáp án và deploy lại, tên file đổi → không bao giờ bị cache cũ. (Ổn định hơn cách để JSON ở `/data/` không hash như prompt gợi ý; vẫn giữ rewrite SPA làm lớp dự phòng.)
- **Lưu trạng thái:** localStorage, có `storageVersion`; dữ liệu hỏng → bỏ qua và khởi tạo lại.
- **Chấm điểm:** ở client (web ôn tập cá nhân, không cần chống gian lận). `điểm = round(10 × đúng / tổng, 1)` — khớp công thức suy ra từ onthiptit.

### 2.1 Cấu trúc thư mục
```
web-on-tap/
├─ PLAN.md · progress.md · DEPLOY.md · README.md
├─ package.json · package-lock.json · vercel.json · vite.config.ts · tsconfig.json · index.html
├─ content/                      ← nguồn sự thật, sửa nội dung ở đây
│  ├─ subjects.json              (triet, mmt)
│  ├─ triet/
│  │  ├─ chapters.json
│  │  ├─ questions.c1.json  questions.c2.json  questions.c3.json
│  │  ├─ summaries.c1.json  …c2  …c3
│  │  ├─ flashcards.json
│  │  ├─ exams.json              (10 đề cố định, chỉ lưu danh sách id)
│  │  └─ review/                 (câu bị loại, câu nghi ngờ — không đưa lên web)
│  └─ mmt/                       (trống, chờ phát triển)
├─ tools/                        ← script Node, chạy offline
│  ├─ extract/                   (1 parser / 1 file nguồn → JSON thô)
│  ├─ merge-dedupe.mjs           (gộp trùng, giữ origin[])
│  ├─ validate.mjs               (chạy trước mỗi build)
│  └─ gen-exams.mjs              (seed cố định)
├─ src/
│  ├─ main.tsx · router.ts · storage.ts · scoring.ts · exam-builder.ts
│  ├─ pages/ Home · Subject · Summary · Flashcards · Practice · Exam · Result · History · ComingSoon
│  └─ components/ QuestionCard · QuestionGrid · Timer · ExplainBox · …
└─ tests/                        (Vitest: scoring, exam-builder, storage, validate)
```
Bản trích văn bản từ PDF (trung gian) để ở scratchpad, không commit.

### 2.2 Schema
```ts
Question {
  id: "triet-c2-0153"; subject: "triet"; chapter: 1|2|3;
  question: string; options: string[];          // 2–5 phương án, đã bỏ tiền tố "A."
  answer: number;                                // index 0-based
  explanation: string;                           // 1–3 câu, lời dễ hiểu
  source: { section: string; pdf_page: number; quote: string };
  origin: string[];                              // ["siêu phẩm#c2-45","de so 2#12"] | ["generated"]
  answer_basis: "key" | "textbook";              // đáp án lấy từ file nguồn hay tự xác định từ giáo trình
  note: string | null;                           // mâu thuẫn đáp án, câu sửa chính tả…
}
Summary   { chapter; sections: [{ id, title, points: [{ text, plain, source }] }] }
Flashcard { id; chapter; front; back; plain; source }
Exam      { id: 1..10; questionIds: string[40]; seed }
```

---

## 3. Màn hình (theo onthiptit, bỏ phần cần server)

| Route | Nội dung |
|---|---|
| `#/` | 2 thẻ môn. MMT: "Đang phát triển". Lối tắt "Làm tiếp" nếu có bài dở |
| `#/triet` | Trang môn: 4 khu Tóm tắt · Flashcard · Luyện chương · Thi thử; banner bài làm dở; lịch sử gần đây |
| `#/triet/tom-tat/:ch` | Tóm tắt theo chương, mỗi ý có nút "Giải thích dễ hiểu" + nhãn nguồn GT |
| `#/triet/flashcard` | Lọc chương, lật thẻ (Space), Đã thuộc/Chưa thuộc, trộn, chỉ ôn thẻ chưa thuộc |
| `#/triet/luyen/:ch` | Chọn số câu (20/40/tất cả), xáo đáp án; hiện đúng/sai + giải thích ngay |
| `#/triet/thi-thu` | 10 đề cố định (điểm lần gần nhất) + "Tạo đề ngẫu nhiên 40 câu" |
| `#/lam-bai/:attemptId` | 2 cột: câu hỏi / lưới câu (đúng/sai/chưa làm/đánh dấu). Thi thử: đồng hồ 60:00, ẩn đáp án, tự nộp khi hết giờ |
| `#/ket-qua/:attemptId` | Điểm /10, đúng·sai·bỏ trống·thời gian; lọc xem lại; **Ôn lại N câu sai**; Làm lại |
| `#/lich-su` | Mọi lần nộp |
| `#/mmt` | Trang "Đang phát triển" |

Có từ đầu: phím tắt `1–4` chọn đáp án, `←/→` đổi câu, `Enter` câu sau. Tự lưu bài dở sau mỗi thao tác, chặn ghi đè đa tab bằng `BroadcastChannel`. Sáng/tối, dùng tốt trên điện thoại.

Không làm: đăng nhập, bảng xếp hạng, diễn đàn, kỳ thi có lịch (cần server).

---

## 4. Quy trình nội dung (bước 3–7)

| Bước | Việc | Kiểm tra đạt |
|---|---|---|
| 3 | Viết parser riêng cho từng file nguồn; xoá watermark (Studocu, "Downloaded by … email", mã lOMoAR) | Số câu parse ra = số câu đếm tay ở mục 1.3 (±0) |
| 3b | Gộp trùng: chuẩn hoá (NFC, bỏ dấu câu, chữ thường) + so khớp gần đúng (≥ 0,9) → giữ 1 bản, ghi đủ `origin` | Báo cáo số cặp trùng; xem tay 20 cặp ngẫu nhiên |
| 3c | Gán chương: theo file nguồn; với "Bộ câu hỏi" (theo Tuần) và "300 câu" → gán theo khớp nội dung với giáo trình | Mọi câu có `chapter` |
| 3d | Câu có đáp án: đối chiếu giáo trình, mâu thuẫn → theo giáo trình + `note` | Danh sách mâu thuẫn trong báo cáo |
| 3e | Câu **không** có đáp án (~640): xác định đáp án từ giáo trình, bắt buộc kèm `quote`; không tìm được căn cứ → `review/`, không lên web | Xem quyết định Q1 |
| 4 | 300 câu mới (100/chương), lô 25 câu, bám đều các mục giáo trình, mỗi câu kèm `quote` + trang | Không trùng ý câu cũ (so khớp ≥ 0,8 → loại) |
| 5 | `validate.mjs`: đủ trường, `answer` hợp lệ, không trùng id/câu, `quote` **tìm thấy trong file .md** (chuẩn hoá khoảng trắng, bỏ mốc trang), `pdf_page` khớp mốc trang gần nhất | 0 lỗi; build fail nếu có lỗi |
| 6 | Tóm tắt + flashcard từ sơ đồ tư duy, đối chiếu giáo trình (~60–80 thẻ/chương) | Mỗi ý có `source` |
| 7 | `gen-exams.mjs` seed cố định: 40 câu/đề, chia theo tỉ lệ số câu mỗi chương trong kho, không trùng trong 1 đề; ưu tiên câu `answer_basis: "key"` hoặc có `quote` | Chạy lại ra đúng 10 đề cũ |

Giải thích cho mọi câu (cũ + mới) viết ở bước 3d/3e/4, cùng lúc đối chiếu giáo trình.

---

## 5. Kiểm thử và deploy (bước 8–10)

- **Vitest:** `scoring` (công thức điểm, bỏ trống), `exam-builder` (40 câu, không trùng, tỉ lệ chương, seed ổn định), `storage` (dữ liệu hỏng/khác version), `validate` (bắt được quote giả, đáp án ngoài phạm vi).
- **Chạy thử trong trình duyệt:** 1 đề luyện chương + 1 đề thi thử đến khi nộp; tải lại ở route con; xem console không lỗi; thử khung điện thoại.
- **Vercel:** `npm run build` = `validate → vite build`. `vercel.json` ghim `npm ci`, `dist`, rewrite SPA, cache `immutable` cho `/assets/*`. `engines.node = 22.x`. `DEPLOY.md` ghi 2 cách (CLI và Git import) + rollback. Đăng nhập Vercel và `vercel --prod` là bước của bạn.

---

## 6. Quyết định cần bạn chốt

**Q1. ~640 câu không có đáp án** (chuong 1–3, de so 1–5) — đề xuất: tự xác định đáp án từ giáo trình, mỗi câu bắt buộc kèm trích dẫn; câu không tìm được căn cứ thì để riêng trong `review/`, không lên web. Câu loại này gắn nhãn nhỏ "Đáp án xác định theo giáo trình" để bạn biết.
Phương án khác: bỏ hẳn nhóm này (kho còn ~900–1.000 câu + 300 mới).

**Q2. Công khai trên Vercel** — kho đề gom từ Studocu và tài liệu người khác. Đề xuất: xoá toàn bộ watermark/tên/email người tải; để link không công bố (không gửi lên công cụ tìm kiếm, thêm `noindex`). Nếu bạn muốn chỉ mình bạn vào được, bật Vercel Deployment Protection (tài khoản Hobby chỉ bảo vệ được link preview, không bảo vệ production).

**Q3. 10 đề thi thử** — đề xuất: câu có thể lặp giữa các đề, không lặp trong 1 đề (như đã ghi trong prompt). Kho đủ lớn nên cũng làm được 10 đề **không trùng nhau** (400 câu khác nhau) nếu bạn muốn.

**Q4. Thứ tự làm** — đề xuất làm theo lát cắt dọc để có web chạy sớm: (1) parse + kho câu có sẵn có đáp án → (2) web luyện/thi thử + deploy bản đầu → (3) 300 câu mới + nhóm câu không đáp án → (4) tóm tắt + flashcard. Cách này cho bạn link Vercel dùng được ngay sau giai đoạn 2.

---

## 7. Ba hướng giao diện (chọn 1)

| | A. Mực giáo trình | B. Son và giấy | C. Đêm ôn thi |
|---|---|---|---|
| Nền | `#F3F5F7` xám lạnh | `#FFFFFF` trắng | `#12161C` (tối mặc định, có bản sáng) |
| Chữ | `#16212C` | `#1A1A1A` | `#E6E9ED` |
| Nhấn | `#1F5FAD` xanh mực | `#A3271F` đỏ son, phụ `#2E4A3F` xanh rêu | `#F2B84B` hổ phách |
| Đúng / Sai | `#1E8A4C` / `#C2362F` | `#2E7D4F` / `#B3261E` | `#4CC38A` / `#F0716A` |
| Font | **Be Vietnam Pro** (thiết kế cho tiếng Việt) cho toàn bộ | **Lora** (serif) cho tiêu đề + **Be Vietnam Pro** cho nội dung | **Mulish** cho toàn bộ |
| Góc bo / nút | 8 px, nút chữ nhật | 4 px, viền mảnh | 10 px, nền đặc |
| Lý do | Bình tĩnh, tương phản cao, đọc lâu không mỏi; hợp màn hình làm bài dày chữ | Cảm giác sách giáo trình chính trị, tiêu đề serif tạo nhịp đọc rõ | Học khuya, hổ phách ít chói hơn xanh/tím trên nền tối |

Cả 3 đều: chữ câu hỏi ≥ 18 px, nút đáp án cao ≥ 48 px trên điện thoại, không gradient tím, không nền kem, không nhãn "01/02/03".
