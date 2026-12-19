# Phân tích cách làm trắc nghiệm của onthiptit.com

> Mục đích: làm tài liệu chuẩn bị để tự xây web ôn trắc nghiệm.
> Ghi chú độ tin cậy: **[Quan sát]** = thấy trực tiếp trên giao diện. **[Suy ra]** = mình suy luận từ giao diện, chưa kiểm chứng ở backend.
> Ngày khảo sát: 18/12/2026. Môn dùng để khảo sát: Triết học Mác - Lênin (BAS1150).
> Không bấm trả lời câu mới và không vào chế độ Thi thử nên không làm thay đổi dữ liệu học của tài khoản. Vì vậy phần "Thi thử" và bảng phím tắt chỉ ghi lại những gì đọc được trên giao diện.

---

## 1. Cấu trúc tổng thể (sitemap)

| Route | Chức năng |
|---|---|
| `/` | Trang chủ: danh sách môn, nút "Làm tiếp: Chương X", chuỗi học (streak) |
| `/mon/<slug-mon>` | Trang môn: các bài theo chương, tạo đề ngẫu nhiên, bài làm dở, lịch sử làm bài |
| `/lam-bai/<slug-mon>-de-<id>` | Màn hình làm bài (luyện tập hoặc thi thử) |
| `/lich-su/<uuid>` | Kết quả và xem lại một lần nộp bài |
| `/ky-thi` | Kỳ thi có lịch, đăng ký trước, chấm trên máy chủ |
| `/goc-thao-luan` | Diễn đàn hỏi đáp (có chủ đề, tìm kiếm, bình luận, thích) |

Menu trên cùng: Trang chủ · Ôn thi (dropdown) · Kỳ thi · Bảng xếp hạng · Tính điểm & Bảng điểm · Tài liệu học tập · Thảo luận. Header có ô tìm kiếm (tên môn, mã môn, mã đề), đổi giao diện sáng/tối, chuỗi học, chuông thông báo, menu người dùng. Có nút Chat nổi ở góc phải.

Mỗi môn có mã môn (ví dụ `BAS1150`) và một **ngân hàng câu hỏi** (Triết: 467 câu).

---

## 2. Mô hình dữ liệu (nội dung) [Quan sát + Suy ra]

```
Môn (Subject)         : mã môn, tên, slug, tổng số câu
 └─ Chương (Chapter)  : tên ("Chương 3: Chủ nghĩa duy vật lịch sử")
     └─ Câu hỏi       : nội dung, 4 lựa chọn A–D (phím tắt cho thấy hỗ trợ đến E),
                        1 đáp án đúng, giải thích kèm nguồn
```

Số câu theo chương (Triết): Chương 1 = 152, Chương 2 = 148, Chương 3 = 167. Tổng = 467.

Điểm hay đáng học theo:
- **Mỗi câu có phần "Giải thích" kèm trích nguồn** giáo trình (ví dụ "Giáo trình Triết học Mác - Lênin PTIT 2021, mục 2.1"). Giải thích chỉ hiện sau khi đã nộp và xem lại.
- Có câu ghi chú "giữ đáp án B theo LMS" khi đáp án chính thức mâu thuẫn với giáo trình. Nên có trường ghi chú để minh bạch nguồn đáp án.
- Thông báo trang chủ nói "đáp án được kiểm duyệt", nên cần quy trình duyệt nội dung.
- Mỗi câu có nút **Báo lỗi** (người dùng báo sai đề/đáp án) và **Đánh dấu** (đánh dấu để xem lại).

---

## 3. Các chế độ làm bài

### 3.1 Bài theo chương (thẻ trên trang môn) [Quan sát]
- Mỗi chương một thẻ: số câu, thời lượng gợi ý (**"152 câu · 100 phút"**), nút **Làm bài**.
- Hiện **"Lần gần nhất: 8,7/10"** nếu đã làm.

### 3.2 Tạo đề ngẫu nhiên [Quan sát]
Form gồm:
- **Chương** (chọn nhiều, bỏ trống = tất cả).
- **Số câu**: 40 / 50 / 60 / Tất cả (467).
- **Chế độ**: Luyện tập hoặc Thi thử.
- **Xáo trộn đáp án** (toggle).
- Nút **Tạo đề và làm bài**.

### 3.3 Luyện tập và Thi thử [Quan sát + Suy ra]
- **Luyện tập**: có "Tạm dừng", "Bắt đầu lại", "Tự chuyển câu", xem được đúng/sai ngay trên bảng câu hỏi (ô xanh = đúng, đỏ = sai). **[Suy ra]** Luyện tập hiện kết quả từng câu ngay khi chọn.
- **Thi thử**: **[Suy ra]** là chế độ có đồng hồ đếm ngược theo thời lượng, không hiện đúng/sai ngay, chấm khi nộp. Mình chưa vào chế độ này nên chưa xác nhận.

### 3.4 Ôn lại câu sai [Quan sát]
Sau khi làm xong, có nút **"Ôn lại N câu sai"** để tạo ngay một bài mới chỉ gồm các câu sai và bỏ trống (ví dụ "Ôn lại 19 câu sai"). Lịch sử có nhiều lượt "Ôn lại câu sai" kiểu 1/1, 1/2, 17/19, nghĩa là có thể lặp lại cho tới khi hết câu sai. Đây là tính năng rất đáng làm.

### 3.5 Bài làm dở (resume) [Quan sát]
Đầu trang môn hiện các banner **"Đang làm dở: Chương 3 · Đã làm 36/167 câu · Luyện tập · lưu lúc 21:44"** với nút **Làm tiếp** và **Bỏ**. Tiến độ được lưu liên tục kèm thời điểm lưu. Trang chủ cũng có lối tắt "Làm tiếp: Chương 3".

### 3.6 Kỳ thi (exam có lịch) [Quan sát]
Trang `/ky-thi` ghi "Đăng ký trước hoặc trong giờ thi. **Bài thi chấm trên máy chủ.**" Mỗi kỳ thi có: tên, môn, khung giờ mở (ví dụ 26/11 20:46 đến 01/12 20:46), loại (Trắc nghiệm), số câu (60), thời gian (50 phút), số thí sinh (29), trạng thái (Đã kết thúc).

---

## 4. Giao diện màn hình làm bài (`/lam-bai/...`) [Quan sát]

Bố cục 2 cột.

**Thanh trên**
- Tên môn, tên chương, nhãn chế độ ("Luyện tập"), "167 câu · đã làm 35".
- Nút: Tạm dừng · Bắt đầu lại · Tự chuyển câu · Phím tắt.
- Chuyển chế độ xem: **Từng câu** / **Tất cả câu**.

**Cột trái: câu hỏi**
- Tiêu đề "Câu 36/167" và nhãn chương.
- Nút **Đánh dấu** và **Báo lỗi**.
- Nội dung câu hỏi, các đáp án dạng thẻ có chữ A, B, C, D.
- Nút **Câu trước** / **Câu tiếp**.

**Cột phải: Danh sách câu**
- Lưới số câu, có bộ đếm "35/167".
- Chú thích màu: **Đúng** (xanh), **Sai** (đỏ), **Chưa làm** (viền trống), **Đánh dấu** (chấm cam).
- Nút **Nộp bài** ở dưới cùng.

**Phím tắt** (chân trang): `← →` đổi câu · `Enter` câu sau · `1–5` chọn A–E.

---

## 5. Màn hình kết quả và xem lại (`/lich-su/<uuid>`) [Quan sát]

- Vòng tròn điểm trên thang 10 (ví dụ **8,7/10**).
- 4 chỉ số: **Đúng · Sai · Bỏ trống · Thời gian** (ví dụ 129 · 19 · 0 · 18:47).
- Nút: **Ôn lại N câu sai** · **Làm lại đề này** · **Về lịch sử**.
- Phần "Xem lại bài làm" có bộ lọc: **Tất cả (148) · Sai và bỏ trống (19) · Đúng (129)**.
- Mỗi câu hiển thị: nhãn Sai/Đúng, đáp án **"Bạn chọn"** (đỏ), **"Đáp án đúng"** (xanh), rồi **Giải thích** có nguồn.

**Công thức điểm [Suy ra, khớp 3 mẫu]:** `điểm = 10 × số câu đúng / tổng số câu`, làm tròn 1 chữ số thập phân.
- 129/148 → 8,7
- 17/19 → 8,9
- 1/2 → 5,0

---

## 6. Lịch sử làm bài [Quan sát]

Mỗi lần nộp tạo một bản ghi gồm: điểm, tên bài (tên chương hoặc "Ôn lại câu sai"), chế độ, số đúng/tổng, số sai hoặc bỏ trống, thời điểm nộp, thời gian làm (mm:ss), và link **Xem lại**. Có trang tổng "Lịch sử làm bài" cho tất cả các môn.

---

## 7. Các cơ chế đáng chú ý

1. **Khóa đa tab**: nếu mở cùng một bài ở tab khác, tab mới hiện *"Bài này đang mở ở một tab khác. Bạn vừa làm tiếp đề này ở tab khác, nên trang này ngừng lưu để không ghi đè bài làm ở đó."* Có 2 nút: **Làm tiếp ở tab này** / **Về trang môn**. Tránh hai tab ghi đè tiến độ của nhau.
2. **Tự lưu tiến độ** gắn với tài khoản (có "lưu lúc …"), nên đổi thiết bị vẫn làm tiếp được. **[Suy ra]** lưu lên server theo từng câu hoặc theo nhịp.
3. **Gamification**: chuỗi học (streak) hiển thị ở header, bảng xếp hạng sinh viên.
4. **Chấm thi ở server** cho kỳ thi, để chống gian lận. Luyện tập có thể chấm ngay ở client nếu đáp án đã được tải về, nhưng điều này chưa kiểm chứng.
5. **Báo lỗi từng câu** để cộng đồng sửa ngân hàng đề.
6. Phần thảo luận có lọc theo chủ đề, môn học, mới nhất, nên là một module riêng. Đã thấy lỗi nhỏ: tiêu đề bài viết thử hiện nguyên thẻ HTML dưới dạng chữ (đã được escape, tốt cho chống XSS).

---

## 8. Gợi ý thiết kế để bạn tự xây (MVP)

### 8.1 Bảng dữ liệu đề xuất (SQL)

```sql
subjects(id, code, slug, name)
chapters(id, subject_id, order_no, name)
questions(id, chapter_id, content, explanation, source_note, status)  -- status: draft/approved
choices(id, question_id, label, content, is_correct)

attempts(id, user_id, subject_id, title, mode, -- practice | exam
         started_at, submitted_at, duration_sec,
         total, correct, score, status)         -- in_progress | submitted
attempt_questions(id, attempt_id, question_id, order_no, choice_order_json)
attempt_answers(attempt_id, question_id, chosen_choice_id, flagged, answered_at)

question_reports(id, question_id, user_id, reason, created_at)
```

- `attempt_questions.choice_order_json` lưu thứ tự đáp án đã xáo, để mở lại bài vẫn đúng thứ tự.
- `attempts.status = in_progress` chính là "bài làm dở".
- "Ôn lại câu sai" = tạo `attempt` mới với các `question_id` có đáp án sai hoặc trống của attempt cũ.

### 8.2 Luồng chính

1. Chọn môn, chọn chương hoặc tạo đề ngẫu nhiên (chương, số câu, chế độ, xáo đáp án).
2. Tạo `attempt` và chọn câu theo điều kiện, nếu xáo thì sinh `choice_order_json`.
3. Làm bài: lưu đáp án và đánh dấu, cập nhật `last_saved_at` (debounce vài giây).
4. Nộp bài: chấm, tính điểm, lưu thời gian làm.
5. Trang kết quả: điểm, thống kê, xem lại (lọc), "Ôn lại câu sai" và "Làm lại".

### 8.3 Thứ tự nên làm

| Giai đoạn | Nội dung |
|---|---|
| 1 | Ngân hàng câu hỏi, làm theo chương ở chế độ luyện tập, nộp bài, kết quả và giải thích |
| 2 | Bài làm dở (resume), lịch sử, "Ôn lại câu sai" |
| 3 | Tạo đề ngẫu nhiên, xáo đáp án, đồng hồ thi thử |
| 4 | Phím tắt, đánh dấu câu, lưới câu hỏi, khóa đa tab (có thể dùng `BroadcastChannel` hoặc cột `active_session_id`) |
| 5 | Báo lỗi câu hỏi, bảng xếp hạng, streak, kỳ thi có lịch |

### 8.4 Lưu ý kỹ thuật
- **Thi thật phải chấm ở server** và không gửi đáp án đúng xuống client trước khi nộp. Luyện tập có thể gửi sớm nếu chấp nhận rủi ro bị xem đáp án.
- Chống ghi đè giữa hai tab bằng id phiên (session id) cho từng attempt.
- Escape toàn bộ nội dung người dùng nhập (thảo luận, báo lỗi) để chống XSS.
- Đáp án và giải thích nên có trường nguồn và trạng thái duyệt để dễ kiểm soát chất lượng.
- Hỗ trợ bàn phím từ đầu: `1–4` hoặc `A–D` chọn đáp án, `←/→` đổi câu, `Enter` câu sau.

---

## 9. Những điều chưa kiểm chứng
- Chế độ **Thi thử** (đồng hồ, có hiện đúng/sai ngay hay không, có tự nộp khi hết giờ không).
- Hành vi của **"Tự chuyển câu"** (độ trễ bao lâu sau khi chọn).
- Nội dung bảng **Phím tắt** đầy đủ (chỉ đọc được dòng tóm tắt ở chân trang).
- Cách API lưu tiến độ và có chấm ở client hay server khi luyện tập (chưa đọc được request mạng).
- Các môn khác có loại câu hỏi khác (nhiều đáp án đúng, điền khuyết) hay không. Mình chỉ thấy câu một đáp án đúng.
