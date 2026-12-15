# Báo cáo khoá AI1308_CT01 (courses.ptitai.org): cấu trúc đề thi và cách nộp bài

Khảo sát ngày 16/12/2026, 00:55–01:00, trên tài khoản của Khánh. Nguồn: trang khoá học `course/view.php?id=9`, 7 bài Assignment, bài review đề MidTerm (attempt 67) và lượt làm Practice đang mở (attempt 90, **chưa nộp**).

---

## 1. Tổng quan trang khoá học

| Mục | Loại | Thời hạn | Trạng thái của bạn |
|---|---|---|---|
| Các thông báo | Forum | — | Chưa có thông báo nào |
| Buổi 1. Git và GitHub | Assignment (chấm tự động) | 1/10 → 19/10/2026 | 10/10 |
| Buổi 2. Quản trị người dùng và phân quyền Linux | Assignment | 1/10 → 19/10 | 10/10 |
| Buổi 3. API và tích hợp LLM | Assignment | 1/10 → 19/10 | 10/10 |
| Buổi 4. Cấu hình PostgreSQL | Assignment | 1/10 → 19/10 | 10/10 |
| Buổi 5. Đóng gói ứng dụng bằng Docker | Assignment | 1/10 → 19/10 | 10/10 |
| **MidTerm** | Quiz | 6/11/2026 13:00–16:00 (đã đóng) | **26.17/40 (65.42%)** |
| **Practice** | Quiz (đề luyện) | mở tới 6/11/2027 | Lượt 1 đang làm dở (bắt đầu 00:53 16/12) |
| Practice_Linux | Assignment | hạn 15/12/2041 | **Mình đã nộp thử: 100/100** |
| Practice_Git | Assignment | hạn 15/12/2026 (đã quá hạn) | **Mình đã nộp thử: 100/100, ghi "submitted 1 day late"** |

Toàn bộ bài thực hành dùng chung một bộ chấm tên **"CAAITE automatic grader"**. Đề thi dùng Moodle Quiz.

---

## 2. Cấu trúc đề thi trắc nghiệm (MidTerm và Practice)

### 2.1 Thông số

| | MidTerm | Practice |
|---|---|---|
| Số câu | 40 | 52 (gồm toàn bộ 40 câu MidTerm + 12 câu mới) |
| Thời gian | 3 giờ | 3 giờ |
| Số lượt làm | 1 | 1 |
| Điểm mỗi câu | 1.00 | 1.00 |
| Bố cục | 1 câu/trang | 1 câu/trang (52 trang) |
| Ngôn ngữ | Tiếng Anh | Tiếng Anh |
| Thứ tự đáp án | Bị xáo trộn | Bị xáo trộn (cùng câu nhưng thứ tự a–d khác MidTerm) |

### 2.2 Dạng câu hỏi: **100% là checkbox (chọn nhiều đáp án)**

Đây là phát hiện quan trọng nhất. Mình kiểm tra mã HTML của cả 92 câu: **tất cả đều là `multichoice` dạng checkbox**. Kể cả câu chỉ có 1 đáp án đúng ("Which value is used…", "What does pwd print?") cũng hiển thị bằng ô checkbox, và đề **không báo trước** câu đó có mấy đáp án đúng.

Hệ quả: lúc nào cũng có thể tích nhiều ô, nên **tích sai bị trừ điểm**.

### 2.3 Cách chấm điểm (suy ra từ bài MidTerm của bạn)

Đối chiếu các ô bạn đã tích với điểm từng câu:

| Câu | Đáp án đúng | Bạn tích | Điểm |
|---|---|---|---|
| Q4 | d | a, d | 0.50 |
| Q15 | d | c, d | 0.50 |
| Q25 | d | a, d | 0.50 |
| Q28 | a, c, d (3 đáp án) | a, d | 0.67 |
| Q30 | a, d | a, c, d | 0.50 |
| Q35 | a, b | b | 0.50 |
| Q5 | b, c | a, c | 0.00 |
| Q21 | d | a, c, d | 0.00 |
| Q37 | a, c | d ("All the statements are correct") | 0.00 |

Quy luật khớp với mọi câu:
- Mỗi đáp án đúng được tích: **+1/(số đáp án đúng)**.
- Mỗi đáp án sai được tích: **−0.5** (trừ 50% điểm câu).
- Điểm câu không âm (thấp nhất là 0).

**Chiến thuật rút ra:**
- Chỉ tích khi chắc chắn. Bỏ sót một đáp án đúng chỉ mất một phần; tích thêm một đáp án sai mất nửa câu.
- Câu một đáp án: tích 1 ô đúng được 1 điểm; tích thêm 1 ô sai chỉ còn 0.5; tích thêm 2 ô sai còn 0.
- Câu nhiều đáp án: nghĩ lại từng phát biểu như câu đúng/sai riêng.
- **Bẫy "All the statements are correct"** (Q37/P51): khi có một phát biểu sai rõ ràng (như "Automatic correction of every failed build instruction") thì không tích ô này, mà tích các phát biểu đúng riêng lẻ.

### 2.4 Các kiểu câu hỏi

1. **Đọc code/lệnh rồi đoán kết quả** (khoảng 55%): YAML workflow, đoạn bash `cd`/`mv`/`chmod`, chuỗi lệnh Git, SQL `CREATE TABLE` + `INSERT`, Pydantic model, `docker run/stop/rm`, `curl -f`.
2. **Định nghĩa/vai trò** (khoảng 30%): staging area, runner, reverse proxy, Let's Encrypt, image và container.
3. **Ghép đúng cặp/thứ tự** (khoảng 15%): hierarchy workflow > job > step, luồng Browser → Caddy → app, luồng CD qua registry, vị trí private key và public key.

Đáp án nhiễu thường gặp:
- **Đảo vị trí**: `app.main:api` / `main.app:api` / `app.api:main`; private key ở runner hay ở EC2.
- **Phóng đại**: "automatically", "every", "guarantee", "unlimited". Gần như luôn sai.
- **Nhầm môi trường chạy**: script của ssh-action chạy trên EC2, không phải trên runner.

### 2.5 Phân bố chủ đề (40 câu MidTerm)

| Chủ đề | Số câu | Bạn được | Tỉ lệ |
|---|---|---|---|
| Git | 5 (Q2, 18, 21, 34 + một phần chung) | 3/4 câu Git thuần | yếu ở staging area |
| Linux | 4 (Q16, 24, 26, 40) | 2/4 | glob `[!ab]`, `cd ..` |
| FastAPI/Pydantic | 6 (Q6, 8, 19, 25, 28, 29) | 5.17/6 | tốt |
| PostgreSQL | 3 (Q9, 13, 23) | 2/3 | NOT NULL và chuỗi rỗng |
| Docker | 6 (Q12, 14, 20, 22, 32, 35) | 3.5/6 | image/container, layer |
| CI (GitHub Actions) | 6 (Q4, 7, 10, 30, 36, 37) | 4/6 | runner, "All correct" |
| CD + SSH + EC2 | 5 (Q11, 17, 27, 31, 33) | 4/5 | script chạy ở đâu |
| Caddy/HTTPS | 5 (Q1, 3, 5, 15, 38, 39) | 2.5/6 | **yếu nhất** |

### 2.6 Các câu bạn mất điểm ở MidTerm (cần nhớ)

| Câu | Đáp án đúng | Ghi nhớ |
|---|---|---|
| Q5 | Accept public HTTPS; Forward to internal HTTP app | Caddy không tạo bảng DB, không đảm bảo logic |
| Q11 | On the EC2 host via SSH | `script:` chạy trên EC2 |
| Q13 | Row inserted with empty string | `NOT NULL` vẫn cho chuỗi rỗng `''` |
| Q20 | Image là template; container có writable layer | Một image tạo được nhiều container; stop không biến thành image |
| Q21 | Define the snapshot of the next commit | Staging area chỉ có nghĩa đó |
| Q22 | Giảm lưu trữ trùng; giảm tải lại | Layer chỉ đọc, dùng chung |
| Q24 | A.txt, notes.txt | `[!ab]` phân biệt hoa thường; `*` không khớp file ẩn bắt đầu bằng `.` |
| Q37 | Consistent checks; earlier feedback | Không tích "All…" |
| Q38 | Issues certificates after validation | Let's Encrypt chỉ cấp chứng chỉ |
| Q39 | Browser → Caddy → application | |
| Q40 | /home/lee/projects | `cd ..` → projects; `./demo/..` → vẫn projects |

---

## 3. Đề Practice: 12 câu mới (ngoài 40 câu MidTerm), kèm đáp án mình phân tích

Đáp án dưới đây là của mình, không phải đáp án chính thức (lượt Practice chưa nộp nên chưa có đáp án hệ thống).

| # | Câu hỏi (tóm tắt) | Đáp án | Giải thích |
|---|---|---|---|
| P1 | `git init` trong thư mục đã có code | Tạo `.git`, **không** tự stage | Không có commit, không có remote |
| P4 | `cd /var/log; cd /tmp; cd …; pwd` | Xem ghi chú | Text trang hiện "cd .." nhưng không đáp án nào là `/`; nhiều khả năng lệnh là `cd -` (đề có câu "ignoring any output produced by cd -") → **/var/log**. Mở lại câu để đọc kỹ |
| P9 | Git objects đúng | commit → tree; blob lưu nội dung; tree gán tên file → object | Blob không chứa parent |
| P14 | 640 + `chmod u+x,g+w,o=r` | **764** | u: 6+1=7, g: 4+2=6, o=4 |
| P20 | 664, `go-w` rồi `u+x` | **rwxr--r--** (744) | |
| P21 | Liệt kê cả container đã dừng | `docker ps -a` | |
| P23 | Liệt kê report.txt, .env, .config, không có `.` `..` | `ls -A` | `-a` có cả `.` và `..` |
| P26 | `git commit -am` với app.py đã tracked, draft.txt mới | Chỉ app.py | `-a` không thêm file untracked |
| P35 | `.gitignore` chứa file đã tracked | debug.log vẫn tracked; sửa nó vẫn hiện trong status | .gitignore không ảnh hưởng file đã tracked |
| P39 | `run -d` → `stop` → `rm web` | Image `nginx:alpine` còn | Container và writable layer đã bị xoá |
| P45 | `git mv old.txt new.txt` + commit | new.txt thay old.txt | `git mv` tự stage |
| P48 | add V2 rồi sửa V3 rồi commit | Commit: V2; working tree: V3 | Commit lấy nội dung lúc `git add` |

28 câu còn lại trùng MidTerm (đã có đáp án chính thức ở mục 2.6 và phần review).

Lượt Practice của bạn **vẫn đang mở, đồng hồ 3 tiếng tính từ 00:53**. Mình chỉ đọc đề, **không chọn đáp án và không bấm nộp**, vì chỉ có 1 lượt làm. Moodle có thể tự nộp khi hết giờ (khoảng 03:53).

---

## 4. Bài thực hành và cách nộp bài

### 4.1 Ba kiểu nộp bài của bộ chấm tự động

| Kiểu | Dùng ở | Cách nộp |
|---|---|---|
| **A. Link repo + mã commit** | Buổi 1 | Dán địa chỉ repo GitHub công khai + mã commit 40 ký tự (lấy ở trang commit trên GitHub) |
| **B. Script Bash** | Buổi 2, Practice_Linux, Practice_Git | Dán lệnh vào ô **Bash commands**, **hoặc** upload một file `.sh` (tối đa 1 MB, 1 file). Chỉ dùng một trong hai |
| **C. File ZIP dự án** | Buổi 3, 4, 5 | Nén thư mục dự án thành `.zip` rồi upload |

**Quy trình chung:**
1. Vào bài → **Add submission** (hoặc **Edit submission** nếu đã nộp).
2. Điền hoặc dán nội dung → **Save changes**.
3. Trạng thái chuyển thành *Latest grading attempt: Queued*. Chờ khoảng 10–20 giây rồi tải lại trang.
4. Kết quả hiện từng tiêu chí *Passed/Failed*, kèm *Score*, *Best recorded grade* và *Graded version*.
5. Muốn sửa thì bấm **Edit submission** và nộp lại. Hệ thống ghi rõ phải **chờ lượt chấm hiện tại xong** mới nộp bản mới. Điểm giữ là **Best recorded grade** (điểm cao nhất).

Môi trường chấm script: hệ thống chạy lệnh của bạn **trong một container Ubuntu sạch**, bắt đầu từ thư mục hiện tại (nên đề luôn viết "In your current directory…"). Sau đó bộ chấm kiểm tra trạng thái file/thư mục và quét nội dung script bằng biểu thức chính quy. Ví dụ, tiêu chí "Có lệnh sao chép" nghĩa là script phải có `cp`, không thể chỉ tạo file trực tiếp ở dir1.

### 4.2 Chi tiết từng bài

**Buổi 1 – Git và GitHub (kiểu A)**
- Yêu cầu: repo công khai có README.md; lịch sử ≥ 5 commit; nộp mã commit 40 ký tự.
- Tiêu chí chấm: có README.md; README ≥ 5 từ; có `.gitignore`; `.gitignore` loại trừ `.env`; ≥ 5 commit.
- Lưu ý: hai tiêu chí `.gitignore` không ghi trong đề bài, chỉ hiện ở phần chấm.

**Buổi 2 – Người dùng và phân quyền Linux (kiểu B)**
- Yêu cầu: tạo user `deploy`, thư mục `/srv/app` thuộc `deploy:deploy`, quyền `0750`; file `/srv/app/trien-khai.txt` có dòng `MOI_TRUONG=staging`.
- Tiêu chí: tạo user; tạo thư mục; owner và group đúng; quyền 0750; file có dòng đúng.
- Script mẫu: `useradd -m deploy; mkdir -p /srv/app; chown deploy:deploy /srv/app; chmod 0750 /srv/app; echo "MOI_TRUONG=staging" > /srv/app/trien-khai.txt`. Script chạy bằng root trong container nên không cần `sudo`.

**Buổi 3 – API và tích hợp LLM (kiểu C)**
- Yêu cầu: `main.py` có `POST /chat` và `GET /health`; `requirements.txt`; `.env` liệt kê tên biến dạng `TEN_BIEN=` (không có giá trị).
- Tiêu chí: có main.py; có 2 endpoint; requirements.txt có dòng fastapi; .env liệt kê tên biến.

**Buổi 4 – PostgreSQL (kiểu C, ZIP thư mục lab-4)**
- Có file mẫu trên Google Drive. Gồm `db.py`, `llm.py` (LLM giả lập), `main.py`, `.env.example`, `kiemtra.py` (tự kiểm tra trước khi nộp).
- Bộ chấm **đọc mã nguồn (chấm tĩnh)**: `CREATE TABLE messages` có cột role và content; hàm lưu có `INSERT` và kết thúc giao dịch (commit); hàm đọc có `SELECT`; `/chat` gọi `luu_tin_nhan`; `/history` gọi `doc_lich_su`; `.env.example` có `DATABASE_URL=`.

**Buổi 5 – Docker (kiểu C, ZIP lab-4 + Dockerfile)**
- Bộ chấm **build image, chạy container và gọi `/health` (chấm động)**.
- Tiêu chí: container trả lời `/health`; JSON có `"status": "ok"`; Dockerfile multi-stage (≥ 2 lệnh `FROM` ở đầu dòng, sau `FROM` thứ hai có `COPY --from=…` hoặc `RUN --mount=…from=`); có `.dockerignore` với nội dung thật; `.dockerignore` loại trừ `.env`.

**Practice_Linux (kiểu B): mình đã nộp thử, đạt 100/100**
- Đề: tạo ex3 → vào ex3 → tạo dir1, dir2 → tạo HelloWorld.txt rỗng, copy vào dir1 → đổi tên thành Hi.txt → chuyển vào dir2.
- Script đã nộp:
  ```bash
  mkdir ex3
  cd ex3
  mkdir dir1 dir2
  touch HelloWorld.txt
  cp HelloWorld.txt dir1/
  mv HelloWorld.txt Hi.txt
  mv Hi.txt dir2/
  ```
- 6 tiêu chí đều Passed: tạo ex3; tạo dir1 và dir2; **có lệnh sao chép**; dir1 chứa bản sao HelloWorld.txt rỗng; Hi.txt ở dir2; **không còn tệp nguồn ở gốc ex3**.

**Practice_Git (kiểu B): mình đã nộp thử, đạt 100/100 (bị ghi nộp trễ 1 ngày)**
- Đề (rút gọn): ex4 → `git init -b main` → config user/email cho repo này → src, docs → HelloWorld.txt, copy vào src → stage → `git mv` đổi tên thành Hi.txt → `git mv` vào docs → commit "Initial commit" → tạo và chuyển sang nhánh feature bằng 1 lệnh → src/app.txt "version 1", commit "Add app.txt" → về main → src/app.txt "main version", commit "Add app.txt on main" → merge feature (xung đột) → giữ cả 2 dòng → add → `git commit --no-edit` → xoá nhánh feature.
- Script đã nộp:
  ```bash
  mkdir ex4
  cd ex4
  git init -b main
  git config user.name "user"
  git config user.email "user@example.com"
  mkdir src docs
  touch HelloWorld.txt
  cp HelloWorld.txt src/
  git add HelloWorld.txt
  git mv HelloWorld.txt Hi.txt
  git mv Hi.txt docs/
  git add -A
  git commit -m "Initial commit"
  git switch -c feature
  echo "version 1" > src/app.txt
  git add src/app.txt
  git commit -m "Add app.txt"
  git switch main
  echo "main version" > src/app.txt
  git add src/app.txt
  git commit -m "Add app.txt on main"
  git merge feature || true      # merge xung đột trả mã lỗi; || true để script chạy tiếp
  printf 'version 1\nmain version\n' > src/app.txt
  git add src/app.txt
  git commit --no-edit
  git branch -d feature
  ```
- Tiêu chí: "ex4" + 12 tiêu chí đều tên "File khớp biểu thức chính quy" (đều Passed). Bộ chấm quét script bằng regex để tìm từng lệnh: `git init -b main`, `git config user.name`, `git mv`, `git switch -c` hoặc `checkout -b`, `--no-edit`, `branch -d`…
- **Cần viết đúng các dạng lệnh mà đề nêu**: đề yêu cầu "-b flag", "single command", "Git command", "git commit --no-edit". Dùng cách khác cho cùng kết quả (ví dụ `mv` thường thay vì `git mv`) có thể bị regex đánh trượt.
- Không có `git config --global`: đề nói "for this repository only".

### 4.3 Bài học về cách thi thực hành

1. **Viết đúng các lệnh có trong đề** (cp, git mv, switch -c, --no-edit), vì bộ chấm vừa kiểm kết quả vừa quét lệnh bằng regex.
2. **Script không có tương tác**: không dùng `nano`/`vim`; merge và commit phải dùng `--no-edit` hoặc `-m`; lệnh có thể trả lỗi giữa chừng (merge xung đột) thì thêm `|| true`.
3. **Chạy từ thư mục hiện tại**: dùng đường dẫn tương đối như đề, không `cd ~` hay `/root`.
4. **Không cần `sudo`**: chạy bằng root trong container sạch. Tuy vậy, có `sudo` thì container có thể không cài sẵn và lệnh lỗi.
5. **Nộp xong chờ khoảng 15 giây, tải lại trang** để xem từng tiêu chí. Sai thì Edit submission và nộp lại (giữ điểm cao nhất).
6. **Một trong hai**: dán lệnh **hoặc** upload `.sh`. File upload sẽ thay script đang được chấm.

---

## 5. Gợi ý ôn trong thời gian còn lại (thi 15:30 ngày 17/12)

1. Làm lại lượt Practice (52 câu, đang mở) theo đúng chiến thuật tích checkbox ở mục 2.3. Ưu tiên 11 câu đã sai và 12 câu mới.
2. Ôn khối **Caddy/HTTPS** (yếu nhất: 2.5/6) và **Linux glob/cd** bằng file tóm tắt Buổi 8 và 10.
3. Tự viết lại script Practice_Git từ trí nhớ, không xem. Đây là dạng bài thực hành nhiều khả năng ra lại với đề tương tự.
