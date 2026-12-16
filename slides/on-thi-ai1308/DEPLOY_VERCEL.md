# Deploy nhanh lên Vercel và giữ web ổn định tới giờ thi

## Bản Vercel khác bản local thế nào

| | Bản local (`docker compose up`) | Bản Vercel |
|---|---|---|
| Trắc nghiệm, 10 đề, đồ hoạ, flashcard | Có | Có |
| Chấm bài code | Đủ mọi tiêu chí (chạy thật trong sandbox) | Chỉ tiêu chí quét lệnh/nội dung; tiêu chí cần chạy thật hiện dấu "·" |
| Tiến độ | Lưu trong trình duyệt, theo từng địa chỉ | Lưu riêng, không dùng chung với bản local |

Vercel chỉ phục vụ file tĩnh trong thư mục `web/`, không có server, nên không có lỗi khởi động chậm hay hết hạn mức.

> **Hiện tại project đã nối GitHub với Root Directory = `slides/on-thi-ai1308`. Cách deploy là `git push` lên `main`.** Chạy `npx vercel --prod` trong thư mục này sẽ báo lỗi "Root Directory does not exist" (vô hại, bản đang chạy không đổi).

## Cách 1: Vercel CLI (chỉ dùng cho lần đầu, trước khi nối GitHub)

Chạy trong thư mục `on-thi-ai1308`:

```bash
npx vercel login
```

```bash
npx vercel --prod
```

Lần đầu CLI hỏi vài câu. Trả lời: Set up and deploy → Yes; scope → tài khoản của bạn; link to existing project → No; tên project tuỳ ý; thư mục code → `./`; sửa cài đặt → No (đã có `vercel.json`). Xong sẽ có địa chỉ dạng `https://<tên>.vercel.app`.

## Cách 2: qua GitHub

1. Push repo lên GitHub.
2. Trên vercel.com chọn Add New → Project → Import repo đó.
3. Ở Root Directory chọn `slides/on-thi-ai1308`. Các mục khác để nguyên (`vercel.json` lo phần còn lại).
4. Deploy. Từ đó mỗi lần push lên nhánh chính là tự deploy lại.

## Giữ ổn định từ giờ tới lúc thi

1. **Kiểm tra trước khi deploy.** Vercel tự chạy `python3 tools/check_static.py` khi build. Nếu dữ liệu lỗi (JSON hỏng, đề trỏ tới câu không có, file thiếu) thì build dừng và bản cũ vẫn chạy. Tự chạy trước ở máy: `python3 tools/check_static.py`.
2. **Sửa câu hỏi thì sinh lại dữ liệu:** `python3 tools/build_bank.py`, rồi `python3 tools/build_exams.py`, rồi kiểm tra như bước 1, rồi commit và `git push origin main`.
3. **Lỗi sau khi deploy thì quay lại bản trước ngay:** `npx vercel rollback` (hoặc trên dashboard: Deployments → bản cũ → Promote to Production).
4. **Chốt bản cuối trước 12:00 ngày 17/12.** Sau giờ đó không deploy nữa, để không gặp lỗi mới sát giờ thi.
5. **Mở được khi mạng yếu:** web có service worker lưu sẵn toàn bộ giao diện và câu hỏi sau lần mở đầu tiên. Mở web một lần khi có mạng tốt.
6. **Dự phòng:** bản local vẫn chạy được bằng `docker compose up -d --build`, mở `http://localhost:8000`.
7. **Kiểm tra nhanh sau mỗi lần deploy:**

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://<tên>.vercel.app/data/exams.json
```

Kết quả phải là `200`. Sau đó mở trang, vào Thi thử, xem đủ 10 đề.

Nếu build trên Vercel báo không có `python3`: trong Project Settings → Build & Development, xoá Build Command, rồi luôn tự chạy bước 1 ở máy trước khi deploy.

## Máy chấm và terminal trên Vercel (Vercel Sandbox)

- `api/grade.js`: chấm bài code trong một máy ảo Ubuntu dùng một lần (sudo, git, python; tự `pip install` FastAPI khi cần). Cách chấm giống `backend/app/grader/runner.py`.
- `api/term.js`: terminal thật; mỗi phiên là một máy ảo sống 15 phút, giữ thư mục hiện tại và biến `export`.
- Xác thực bằng OIDC token Vercel tự cấp cho project, không cần khai báo secret.
- Máy ảo tạo với `persistent: false` để không sinh snapshot (gói Hobby giới hạn dung lượng snapshot).
- Thử ở máy local: `npx vercel env pull .env.local`, rồi chạy script Node có `--env-file=.env.local`.
