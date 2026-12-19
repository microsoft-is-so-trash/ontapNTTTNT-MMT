# Triển khai lên Vercel

Web chỉ gồm file tĩnh (HTML, JS, CSS, font). Không có server, database hay biến môi trường, nên trên Vercel gần như không có chỗ nào hỏng được. Mỗi lần deploy tạo một bản riêng, không bị sửa đổi, và quay lại bản cũ được ngay.

## Trước khi deploy (chạy ở máy)

```bash
cd web-on-tap
npm ci
npm test
npm run build
```

`npm run build` chạy 3 bước: kiểm tra kho đề → kiểm tra kiểu TypeScript → build. Bước nào lỗi thì dừng. Trên máy, bước kiểm tra kho đề còn đối chiếu trích dẫn với giáo trình (`../Triết/*.md`). Trên Vercel không có file giáo trình nên bước đối chiếu đó được bỏ qua; các kiểm tra còn lại vẫn chạy.

## Cách 1 — Nhanh nhất: dùng lệnh `vercel`

Cần làm 1 lần: cài công cụ và đăng nhập (đăng nhập là bước bạn tự làm trên trình duyệt).

```bash
npm i -g vercel
```

```bash
vercel login
```

Deploy bản thử (preview), mở link xem trước:

```bash
cd web-on-tap && vercel
```

Lần đầu, Vercel hỏi vài câu. Trả lời: *Set up and deploy* → Yes; *Which scope* → tài khoản của bạn; *Link to existing project* → No; *Project name* → ví dụ `on-tap-triet`; *In which directory is your code located* → `./`. Vercel tự đọc `vercel.json`, không cần chỉnh gì thêm.

Đưa lên bản chính thức (production):

```bash
cd web-on-tap && vercel --prod
```

## Cách 2 — Ổn định lâu dài: nối với GitHub

1. Đẩy repo lên GitHub, **để chế độ Private**. Lý do: thư mục `Triết/` có giáo trình và bộ đề của người khác; web không chứa giáo trình, nhưng repo thì có.
2. Vào vercel.com → **Add New… → Project** → chọn repo → **Import**.
3. Ở **Root Directory** chọn `mmt/web-on-tap` (thư mục chứa `package.json` của web). Các mục Build/Output để trống: Vercel đọc từ `vercel.json`.
4. Bấm **Deploy**.

Từ đó: mỗi lần push lên nhánh `main` → tự deploy bản chính thức; push nhánh khác → có link preview riêng để thử trước.

## Quay lại bản cũ khi bản mới lỗi

- Trên web: Vercel Dashboard → project → **Deployments** → chọn bản cũ đang tốt → **⋯ → Promote to Production**.
- Bằng lệnh:

```bash
vercel rollback
```

## Cấu hình đã có sẵn trong `vercel.json` và lý do

| Cấu hình | Lý do |
|---|---|
| `installCommand: npm ci` | Cài đúng phiên bản trong `package-lock.json`, không tự nâng cấp thư viện. |
| `engines.node = 24.x` (package.json) | Vercel dùng đúng bản Node đã chạy thử ở máy. |
| `buildCommand: npm run build` | Có bước kiểm tra kho đề: dữ liệu sai thì build dừng, Vercel giữ nguyên bản đang chạy. |
| Rewrite về `index.html` | Dự phòng: web dùng đường dẫn dạng `/#/...` nên vốn không bị 404 khi tải lại trang. |
| `Cache-Control: immutable` cho `/assets/*` | File JS/CSS/dữ liệu câu hỏi có mã hash trong tên. Sửa đáp án → tên file đổi → người dùng luôn nhận bản mới, không bao giờ thấy đáp án cũ. |
| `X-Robots-Tag: noindex` + thẻ meta | Không cho Google và các công cụ tìm kiếm khác lập chỉ mục. Link chỉ người có link mới vào được. |
| `Content-Security-Policy` và các header bảo mật | Chỉ cho chạy script và font từ chính trang web. Không cho trang khác nhúng trang này. |

## Sau khi deploy: kiểm tra nhanh (2 phút)

1. Mở link production → vào **Triết học → Thi thử** → bấm **Làm bài** ở Đề số 1.
2. Bấm **F5** khi đang làm bài → trang vẫn mở đúng bài, đồng hồ chạy tiếp.
3. Chọn vài đáp án → **Nộp bài** → thấy điểm và phần xem lại.
4. Mở DevTools (F12) → tab **Console** → không có dòng đỏ.

## Lưu ý

- Tiến độ và lịch sử làm bài lưu trong trình duyệt (localStorage) của từng máy. Đổi máy hoặc xoá dữ liệu trình duyệt sẽ mất lịch sử.
- Gói miễn phí (Hobby) của Vercel không đặt mật khẩu được cho bản production. Muốn chỉ mình bạn vào được thì cần gói trả phí, hoặc chỉ dùng link preview (có bật Vercel Authentication).
