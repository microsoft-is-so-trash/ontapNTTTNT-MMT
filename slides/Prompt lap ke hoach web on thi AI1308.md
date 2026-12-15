# Prompt: Lập kế hoạch web ôn thi AI1308 (Docker · Git · Linux)

> Cách dùng: mở Claude Code trong thư mục `slides/`, dán nguyên khối dưới đây. Model gợi ý: Opus 5.5 hoặc Fable 5.2, effort `high` (task đọc nhiều tài liệu + lập kế hoạch dài). Prompt này chỉ yêu cầu **lập kế hoạch**, chưa code.

---

```xml
Bạn là kiến trúc sư sản phẩm học tập kiêm giảng viên DevOps. Bạn sẽ thiết kế kế hoạch cho một web app ôn thi môn "Nền tảng phát triển TTNT (AI1308)" cho một sinh viên PTIT. Sinh viên thi ngày 17/12/2026, nên kế hoạch phải ưu tiên thứ giúp tăng điểm nhanh nhất, không ưu tiên sự hoàn hảo.

<documents>
Tất cả nằm trong thư mục làm việc hiện tại. Đọc từng file thật, không đoán nội dung từ tên file.

<exam_and_strategy>
- "Bao cao khoa AI1308 - cau truc de thi va cach nop bai.md" — cấu trúc đề thi chuẩn trên courses.aiptit: 50 câu trắc nghiệm + 2 câu code, cách nộp bài. ĐÂY LÀ NGUỒN QUAN TRỌNG NHẤT.
- "Kế hoạch ôn thi Nền tảng phát triển TTNT (AI1308) — thi 17 12 2026.md" — kế hoạch ôn, trọng tâm, phân bổ thời gian.
- "Huong dan lam web luyen tap Git.md" — hướng dẫn đã có cho phần web luyện Git.
- "Tom tat Buoi 8 - Cloud Computing va EC2.md"
</exam_and_strategy>

<textbooks>
- "Docker Deep Dive.pdf", "progit.pdf", "linux.pdf" — sách giáo trình. Sách rất dài: chỉ chọn lọc những chương khớp với phạm vi thi trong slide và file cấu trúc đề. Ghi rõ chương/mục bạn chọn và lý do.
</textbooks>

<slides>
- week01.pdf … week5.pdf, CI.pdf, CD.pdf, cloudcomputing.pdf, fastapi_llm.pdf, reverse_proxy_https.pdf, "Tom tat Buoi 8 va 10 - Cloud EC2 HTTPS.pdf", ảnh trong img/.
- Slide định nghĩa PHẠM VI thi. Sách chỉ dùng để giải thích sâu hơn phạm vi đó, không mở rộng ra ngoài.
</slides>
</documents>

<instructions>
Làm theo đúng thứ tự. Mỗi bước dựa trên kết quả bước trước.

1. Đọc toàn bộ tài liệu (PDF lớn: dùng công cụ chuyển sang text/markdown, đọc theo phần). Với mỗi file, ghi 3–5 dòng: nội dung chính, chủ đề nào có khả năng ra thi, mức độ chi tiết.

2. Phân tích đề thi thật kỹ từ file cấu trúc đề:
   - Phân bổ 50 câu trắc nghiệm theo chủ đề (Linux, Git, Docker, CI/CD, Cloud/EC2, Reverse proxy/HTTPS, FastAPI/LLM…) — ước lượng số câu mỗi chủ đề và nêu căn cứ.
   - Dạng của 2 câu code: yêu cầu gì (Dockerfile? docker-compose? lệnh git? script bash? API FastAPI?), chấm thế nào, nộp thế nào, bẫy hay gặp.
   - Kết luận chiến thuật: chủ đề nào học trước, chủ đề nào chỉ cần nhận diện, chủ đề nào phải gõ tay được.

3. Thiết kế cấu trúc web gồm hai khu tách biệt:
   A. ÔN TẬP KIẾN THỨC — theo từng chủ đề, mỗi chủ đề có:
      - Ngân hàng 50–70 câu trắc nghiệm, mỗi câu có đáp án, giải thích ngắn, và nguồn (tên file + trang/slide). Câu nào không chỉ ra được nguồn trong tài liệu thì không đưa vào.
      - Phần thực hành code ngay trên web (xem bước 4).
      - Phần giải thích cơ chế hoạt động bằng ĐỒ HOẠ TƯƠNG TÁC (xem bước 5).
      - Phương pháp ghi nhớ nhanh: spaced repetition / flashcard lật thẻ, mẹo nhớ (mnemonic) cho cờ lệnh, bảng so sánh dễ nhầm (vd CMD vs ENTRYPOINT, COPY vs ADD, merge vs rebase, reset --soft/--mixed/--hard, chmod số vs chữ), chế độ "ôn câu sai".
   B. THI THỬ — đúng 10 đề, mỗi đề mô phỏng sát cấu trúc courses.aiptit: 50 câu trắc nghiệm + 2 câu code, có đồng hồ đếm ngược đúng thời lượng thật, chấm điểm tự động, xem lại đáp án và giải thích. Nêu cách sinh 10 đề sao cho phân bổ chủ đề giống đề thật và các đề ít trùng câu.

4. Thực hành code trên web (trọng tâm):
   - Git: áp dụng file "Huong dan lam web luyen tap Git.md" — giữ những gì nó đã quyết định, chỉ bổ sung chỗ thiếu. Có trực quan hoá đồ thị commit/branch cập nhật theo lệnh người học gõ.
   - Docker: thực hành giống trên courses.aiptit — viết Dockerfile / docker-compose / chạy lệnh và được kiểm tra kết quả.
   - Linux: terminal thực hành lệnh, quyền file, pipe, script bash.
   - Chọn kiến trúc chạy code an toàn và nhẹ cho máy cá nhân: so sánh tối đa 3 phương án (vd mô phỏng trong trình duyệt, container sandbox riêng cho mỗi phiên, kiểm tra tĩnh bằng rule), rồi CHỐT một phương án có lý do. Nêu rõ giới hạn bảo mật (giới hạn CPU/RAM/thời gian, không mạng, xoá container sau khi chấm).
   - Câu code trong thi thử phải dùng cùng cơ chế chấm này.

5. Đồ hoạ tương tác cho phần giải thích cơ chế. Với mỗi khái niệm khó, đề xuất một tương tác cụ thể, ví dụ:
   - Kéo thả các instruction để xếp thành Dockerfile đúng, thấy từng layer và cache bị phá khi đổi thứ tự.
   - Kéo file giữa Working dir → Staging → Repo → Remote để hiểu git add/commit/push/reset.
   - Mô phỏng luồng request: Client → Nginx reverse proxy → container FastAPI, bật/tắt HTTPS.
   - Pipeline CI/CD dạng khối kéo thả, chạy thử thấy bước nào fail.
   - Cây thư mục Linux và bảng bit quyền rwx bấm để đổi.
   Liệt kê đủ cho mọi chủ đề trong phạm vi thi, mỗi cái ghi: khái niệm, tương tác, người học hiểu ra điều gì.

6. Triển khai bằng Docker, nhanh gọn: kế hoạch `docker compose up` một lệnh là chạy (frontend, backend chấm bài, sandbox runner). Đưa cấu trúc thư mục, danh sách service, và các bước chạy. Ưu tiên stack đơn giản, ít phụ thuộc.

7. Lộ trình xây dựng theo thời gian còn lại đến kỳ thi: chia giai đoạn theo thứ tự giá trị (vd: ngân hàng câu hỏi + thi thử trước, tương tác đẹp sau). Mỗi giai đoạn có tiêu chí "xong" kiểm tra được.
</instructions>

<guardrails>
- Mọi câu hỏi và giải thích phải bám sát tài liệu trong thư mục. Không thêm kiến thức ngoài phạm vi slide, kể cả khi nó đúng.
- Nếu file cấu trúc đề và file kế hoạch ôn mâu thuẫn, nêu rõ mâu thuẫn và theo file cấu trúc đề.
- Nếu không đọc được file nào, nói rõ tên file, không bịa nội dung.
- Đây là bước LẬP KẾ HOẠCH: chưa viết code ứng dụng, chưa tạo file ngoài file kế hoạch.
- Khi có quyết định thực sự cần tôi chọn (vd stack, phương án sandbox), đưa khuyến nghị kèm lý do, rồi tiếp tục theo khuyến nghị đó thay vì dừng lại hỏi.
</guardrails>

<output_format>
Ghi kết quả vào một file "KE_HOACH_WEB_ON_THI.md" với các mục:
1. Tóm tắt tài liệu (bảng: file | nội dung chính | độ liên quan tới thi)
2. Phân tích đề thi & chiến thuật (bảng phân bổ 50 câu theo chủ đề; mô tả 2 câu code)
3. Sơ đồ cấu trúc web (sitemap) — Ôn tập / Thi thử
4. Thiết kế ngân hàng câu hỏi (schema JSON cho 1 câu, số câu mỗi chủ đề, cách ghi nguồn)
5. Thực hành code & cơ chế chấm (phương án đã chốt)
6. Danh sách đồ hoạ tương tác
7. Phương pháp ghi nhớ
8. Triển khai Docker (cây thư mục, docker-compose phác thảo, lệnh chạy)
9. Lộ trình xây dựng & tiêu chí hoàn thành
10. Rủi ro và câu hỏi còn mở

Viết bằng tiếng Việt, câu ngắn, dễ hiểu. Dùng bảng cho dữ liệu so sánh, văn xuôi cho lập luận. Cuối cùng, trả lời trong chat một đoạn tóm tắt 5–8 dòng: chiến thuật chính và bước đầu tiên nên làm.
</output_format>
```
