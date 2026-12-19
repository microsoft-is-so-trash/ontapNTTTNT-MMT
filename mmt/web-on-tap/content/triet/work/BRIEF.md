# Brief soạn nội dung Triết học (dùng chung cho mọi lô việc)

Bạn soạn nội dung ôn thi môn Triết học Mác - Lênin cho sinh viên. **Nguồn duy nhất là giáo trình** trong
`tools/.raw/work/gt-c{N}.md` (chương N). Không dùng kiến thức ngoài giáo trình. Đọc file theo từng phần
(Read với offset/limit) cho tới khi tìm được đoạn cần.

## Quy tắc trích dẫn (bắt buộc — script sẽ kiểm tra, sai là bị loại)
- `quote`: chép **nguyên văn, liền mạch** 1–2 câu từ file giáo trình, dài 40–300 ký tự.
- Được phép nối qua chỗ xuống dòng / dòng trống. **Không** chép mốc `<!-- Trang N -->`, không chép số trang đứng riêng một dòng.
- Không sửa chính tả, không thêm/bớt chữ, không dùng "..." để cắt giữa câu. Nếu cần bỏ đoạn giữa, hãy chọn câu khác ngắn hơn.
- Script tự tìm số trang từ quote, bạn không cần ghi trang.
- `section`: vị trí mục trong giáo trình, ví dụ `"Chương 2, I.1.c Định nghĩa vật chất của Lênin"`.

## Quy tắc giải thích
- `explanation`: 1–3 câu tiếng Việt dễ hiểu, nói vì sao đáp án đúng (và nếu cần, vì sao phương án dễ nhầm là sai). Không lặp lại nguyên câu hỏi.
- Ví dụ đời sống ngắn được phép nếu giúp nhớ, nhưng nội dung chính phải khớp giáo trình.

## Ghi file
- Ghi đúng đường dẫn được giao, là **một mảng JSON hợp lệ** (UTF-8). Ghi dần sau mỗi khoảng 25–40 mục (ghi đè cả file với mảng đã có), để không mất việc nếu bị ngắt.
- Trước khi kết thúc, chạy trong thư mục `web-on-tap`: `node tools/check-quotes.mjs <file>`. Lệnh này báo JSON lỗi và mọi quote không tìm thấy. **Sửa hết các quote bị báo** (chép lại nguyên văn từ giáo trình) rồi chạy lại cho tới khi đạt 100%. Mục nào không tìm được quote đúng thì bỏ mục đó (với loại B/C: bỏ `quote`, `section` và để `textbook_answer`/`answer` là `null`).
- Chỉ ghi vào file được giao. Không sửa file nào khác.
- Báo cáo cuối: số mục đã làm, số mục bỏ qua và lý do (1–3 dòng).

## Định dạng theo loại việc

### A. Câu hỏi mới — `content/triet/work/generated/c{N}.json`
```json
[{ "question": "...", "options": ["...", "...", "...", "..."], "answer": 0,
   "explanation": "...", "section": "...", "quote": "..." }]
```
- Đúng 4 phương án, 1 đáp án đúng. Phương án sai phải hợp lý (lấy từ khái niệm gần trong giáo trình), không vô lý, không dùng "Cả A, B, C" quá 10% số câu.
- Đa dạng: định nghĩa, phân biệt khái niệm, nhận diện ví dụ thực tế thuộc quy luật/phạm trù nào, câu "không đúng/ngoại trừ", điền từ, tác giả–tác phẩm–luận điểm có trong giáo trình.
- Phủ đều các mục của chương (không dồn vào vài mục). Không trùng ý với câu đã có trong `tools/.raw/work/explain-c{N}-p*.json`.
- Vị trí đáp án đúng (0–3) phân bố đều.

### B. Xác định đáp án — `content/triet/work/resolved/c{N}.json`
Đầu vào: `tools/.raw/work/nokey-c{N}.json` (mỗi câu có `key`).
```json
[{ "key": "chuong1#12", "answer": 2, "explanation": "...", "section": "...", "quote": "..." },
 { "key": "deso3#7", "answer": null, "reason": "giáo trình không đề cập" }]
```
- `answer` là index 0-based trong `options` đã cho. Chỉ chọn khi giáo trình đủ căn cứ; không chắc thì `null` + `reason`.
- Câu có phương án "Cả A, B, C"/"Cả a và b" thì hiểu theo đúng thứ tự phương án đã cho.

### C. Giải thích + kiểm tra đáp án — `content/triet/work/explained/c{N}-p{K}.json`
Đầu vào: `tools/.raw/work/explain-c{N}-p{K}.json` (có `answer` theo bộ đề gốc).
```json
[{ "id": "triet-c1-0001", "textbook_answer": 1, "explanation": "...", "section": "...", "quote": "..." }]
```
- `textbook_answer`: đáp án đúng theo giáo trình (index 0-based). Thường trùng `answer` gốc. Nếu giáo trình cho thấy rõ đáp án gốc **sai**, ghi index đúng và giải thích căn cứ. Nếu giáo trình không đủ căn cứ để kết luận, ghi `null` và vẫn viết giải thích ngắn dựa trên đáp án gốc (không có quote thì bỏ `quote`/`section`).
- Nếu câu hỏi thuộc chương khác, vẫn giải thích nếu tìm được trong file chương đó; nếu không, ghi `"textbook_answer": null, "explanation": "", "wrong_chapter": true`.

### D. Tóm tắt + flashcard — `content/triet/work/summaries/c{N}.json`
Đầu vào: sơ đồ tư duy `tools/.raw/work/sodo.txt` (phần của chương N) + giáo trình chương N.
```json
{ "chapter": 1,
  "sections": [{ "title": "I. Triết học và vấn đề cơ bản của triết học",
                 "points": [{ "text": "ý chính, đúng trọng tâm thi", "plain": "giải thích dễ hiểu 1–3 câu", "section": "...", "quote": "..." }] }],
  "flashcards": [{ "front": "câu hỏi/thuật ngữ ngắn", "back": "đáp án cốt lõi", "plain": "1 câu dễ hiểu", "section": "...", "quote": "..." }] }
```
- Bám cấu trúc sơ đồ tư duy. Trọng tâm thi: khái niệm, định nghĩa, nội dung nguyên lý/quy luật/phạm trù, ý nghĩa phương pháp luận. Bỏ phần lịch sử dài không ra thi.
- Mỗi chương khoảng 20–40 điểm tóm tắt và 60–80 flashcard.
