# Kế hoạch web ôn thi AI1308 (Docker · Git · Linux · FastAPI · CI/CD · Caddy)

Lập ngày 16/12/2026. Thi lúc 15:30 ngày 17/12/2026, tức là còn khoảng 1 ngày.

> **Cập nhật 16/12:** làm bản đầy đủ ngay (không chỉ bản tối thiểu). Mã nguồn ở thư mục `on-thi-ai1308/`. 2 câu code trong đề có thể rơi vào **bất kỳ chủ đề nào đã có trong phần thực hành** trên courses.ptitai.org (Buổi 1–5, Practice_Linux, Practice_Git), không chỉ Linux và Git.

---

## 1. Tóm tắt tài liệu

| File | Nội dung chính | Liên quan tới thi |
|---|---|---|
| Bao cao khoa AI1308 – cau truc de thi… | Cấu trúc đề MidTerm (40 câu) và Practice (52 câu). Cách chấm checkbox. 3 kiểu nộp bài thực hành. Script mẫu Practice_Linux và Practice_Git đã đạt 100/100 | **Cao nhất.** Đây là nguồn chính cho thể thức thi và cách chấm |
| Kế hoạch ôn thi… (143 KB) | Ưu tiên theo chủ đề, Ngân hàng code phải viết được, các lab B1–B9, C1–C9, bảng "Chi tiết từ sách" có ghi số trang | Cao. Phần "Chi tiết từ sách" đã chọn lọc sẵn 3 cuốn sách |
| Huong dan lam web luyen tap Git.md | Thiết kế web Git: khoá → chặng → level, file JSON cho level, 3 khối minh hoạ, bộ giả lập bất biến, 6 chế độ luyện | Cao cho phần Git. Kế hoạch này giữ nguyên các quyết định trong file đó |
| Tom tat Buoi 8 – Cloud Computing va EC2.md | IaaS/PaaS/SaaS, AMI, key pair, Security Group, Free Tier, đưa stack Docker lên EC2, reverse proxy, HTTPS | Trung bình–cao (EC2 + Caddy chiếm khoảng 10/40 câu) |
| week01.pdf (85 tr.) | Git: VCS, snapshot, SHA-1, ba trạng thái, config, init/clone, status, .gitignore, diff, commit, rm/mv, log, hoàn tác, remote, tag, khái niệm nhánh | Cao |
| week02.pdf (67 tr.) | Branch, switch, 3-way merge, quản lý nhánh (-v, --merged, -d/-D, đổi tên), remote-tracking, fetch/pull, push, upstream, rebase, --onto | Cao |
| week3.pdf (33 tr.) | Linux: shell, đường dẫn, glob, dot file, mkdir/cp/mv/rm, ln và ln -s, pipeline, quyền rwx, chmod, umask, su/sudo, chown, SSH, scp/rsync, ping | Cao |
| fastapi_llm.pdf (19 tr.) | Client–server, HTTP, REST, JSON, khung FastAPI, .env, gọi Gemini, kiểm thử endpoint | Cao |
| week4.pdf (35 tr.) | Cấu trúc dự án, Uvicorn/ASGI, APIRouter, Pydantic, Depends, PostgreSQL, DATABASE_URL, BaseSettings, CRUD, JOIN, 3 lỗi SQL, migration | Cao |
| week5.pdf (15 tr.) | Docker: kiến trúc, image, layer, container, ví dụ Nginx, chatbot app, push Docker Hub. **Không có** multi-stage và Compose | Cao |
| CI.pdf (27 tr.) | CI/CD, runner, workflow/job/step, trigger, ci.yml, pytest, cơ chế đỏ/xanh, build image, đọc log | Cao (7/40 câu) |
| CD.pdf (27 tr.) | Kiến trúc CD, GitHub Secrets, registry, build-push, SSH lên EC2, test/log, troubleshooting | Cao |
| cloudcomputing.pdf (20 tr.) | Cloud, EC2, Security Group, đưa stack Docker lên EC2 | Trung bình |
| reverse_proxy_https.pdf (25 tr.) | Reverse proxy, HTTPS và chứng chỉ, Caddy, tên miền và bản ghi A, chẩn đoán | Cao (khối điểm thấp nhất ở MidTerm: 2,5/6) |
| Docker Deep Dive.pdf (191 tr.) | Sách tham khảo | Chỉ dùng **ch.4–8** (engine, image, container, Dockerfile, multi-stage). Bỏ Swarm, network nâng cao, bảo mật (ch.9+) |
| progit.pdf (501 tr.) | Sách tham khảo | Chỉ dùng **ch.1–3** và mục SSH key của ch.4. Bỏ ch.5–10 (workflow phân tán, công cụ, nội bộ Git) |
| linux.pdf – The Linux Command Line (597 tr.) | Sách tham khảo | Chỉ dùng **ch.2–4, 6, 9–11, 16**, đúng theo các mục của week3. Bỏ ch.5, 7, 8, 12–36 |

**Lý do chọn chương:** slide quyết định phạm vi thi. Sách chỉ dùng cho các chi tiết mà slide nói ngắn nhưng hay thành câu bẫy. Ví dụ: `ls -A`, `commit -a` bỏ qua file untracked, lệnh nào trong Dockerfile tạo layer. Bảng "Chi tiết từ sách" trong file Kế hoạch ôn thi đã ghi số trang cho từng ý. Web dùng bảng đó làm nguồn cho phần câu hỏi lấy từ sách.

**Mâu thuẫn giữa các nguồn:**
1. Bạn nói đề thi gồm "50 câu trắc nghiệm + 2 câu code". Các file đã khảo sát chỉ thấy 40 câu (MidTerm) và 52 câu (Practice), và hai bài thực hành chấm tự động tách riêng (Practice_Linux, Practice_Git). Kế hoạch này giả định đề cuối kỳ có **50 câu checkbox + 2 bài nộp script bash chấm tự động**, theo đúng kiểu Practice_Linux và Practice_Git. Đây là cách hiểu khớp nhất với file cấu trúc đề.
2. File Kế hoạch ôn thi ghi "câu viết code trực tiếp trong đề trắc nghiệm". File cấu trúc đề cho thấy 100% câu quiz là checkbox. Kế hoạch theo **file cấu trúc đề**: phần code trong quiz là dạng *đọc code rồi chọn đáp án*.
3. Multi-stage build và Compose không có trong slide week5, nhưng bài Buổi 5 lại chấm multi-stage. Web vẫn đưa vào, gắn nhãn "từ bài thực hành / sách ch.8".

---

## 2. Phân tích đề thi và chiến thuật

### 2.1 Cách chấm: điều quyết định chiến thuật

- Mọi câu đều là checkbox. Đề **không báo trước** câu có mấy đáp án đúng.
- Mỗi ô đúng được tích: +1/(số đáp án đúng). Mỗi ô sai được tích: −0,5. Điểm câu thấp nhất là 0.
- Vì thế bỏ sót một ô rẻ hơn tích nhầm một ô. **Chỉ tích ô mình chắc chắn.**
- Câu hỏi "Which … best / What is the result" thường chỉ có 1 đáp án đúng. Câu "Which statements…" thường có 2–3 đáp án đúng.
- Bẫy hay gặp: "All the statements are correct"; các từ phóng đại ("automatically", "every", "guarantee"); đảo vị trí (`app.main:app` / `main.app:app`; private key ở runner hay ở EC2); nhầm nơi chạy (`script:` của ssh-action chạy **trên EC2**).

Web phải chấm **đúng công thức này** ở mọi chỗ (ôn tập lẫn thi thử). Như vậy thói quen "chỉ tích khi chắc" được luyện mỗi ngày.

### 2.2 Phân bổ 50 câu theo chủ đề (ước lượng)

Căn cứ: phân bố 40 câu MidTerm, nhân lên cho 50 câu, rồi cộng phần nghiêng về Git/Linux/Docker của 12 câu mới trong đề Practice (6 câu Git, 4 câu Linux, 2 câu Docker).

| Chủ đề | MidTerm (40) | Ước lượng đề 50 câu | Điểm MidTerm của bạn | Mức học |
|---|---|---|---|---|
| Git | 4 | **7** | 3/4 | Gõ tay được |
| Linux | 4 | **6** | 2/4 | Gõ tay được |
| Docker | 6 | **8** | 3,5/6 | Gõ tay được |
| FastAPI + Pydantic + test | 6 | **6** | 5,2/6 | Đọc hiểu code |
| PostgreSQL | 3 | **3** | 2/3 | Đọc hiểu code |
| CI (GitHub Actions) | 7 | **8** | 5/7 | Đọc hiểu YAML |
| CD + EC2 + SSH | 4 | **6** | 3/4 | Nhận diện + đọc YAML |
| Caddy + HTTPS | 6 | **6** | 2,5/6 | Nhận diện. **Yếu nhất** |
| **Tổng** | 40 | **50** | 26,17 | |

### 2.3 Hai câu code

Chủ đề: **ngẫu nhiên** trong 7 bài thực hành đã có (Buổi 1 Git/GitHub, Buổi 2 user và phân quyền, Buổi 3 FastAPI, Buổi 4 PostgreSQL, Buổi 5 Docker, Practice_Linux, Practice_Git). Vì vậy web luyện cả 3 kiểu nộp: script bash, bộ file dự án (như ZIP) và repo có lịch sử commit (Buổi 1 được đổi thành script tạo repo).

Với bài script: nộp một **script bash** (dán vào ô hoặc upload file `.sh`). Bài chạy trong container Ubuntu sạch với quyền root, bắt đầu từ thư mục hiện tại. Bộ chấm kiểm tra 2 thứ:
1. **Trạng thái cuối** của file, thư mục và repo.
2. **Regex trên nội dung script**: script phải có đúng các dạng lệnh mà đề nêu (`cp`, `git mv`, `git switch -c`, `--no-edit`, `branch -d`…).

Với bài dự án (Buổi 3–5): bộ chấm đọc mã nguồn (tên file, endpoint, `CREATE TABLE`, `INSERT` + commit, Dockerfile multi-stage, `.dockerignore`) và với Buổi 5 thì chạy app rồi gọi `/health`.

Bẫy: dùng `nano`/`vim`; quên `|| true` sau lệnh `git merge` bị xung đột; dùng `git config --global` trong khi đề nói "for this repository only"; dùng `mv` thường thay vì `git mv`; thêm `sudo`; `cd ~`.

### 2.4 Chiến thuật học

1. **Học trước** (nhiều câu, bạn còn yếu): Caddy/HTTPS, Docker image/container/layer, Linux glob và `cd`, Git staging.
2. **Chỉ cần nhận diện**: IaaS/AMI/Free Tier, Delivery vs Deployment, Let's Encrypt, ASGI.
3. **Phải gõ được từ trí nhớ**: 2 script bash (Practice_Linux, Practice_Git) và các biến thể của chúng.
4. Đọc mọi câu theo kiểu đúng/sai **từng phát biểu**, không đọc theo kiểu chọn 1 trong 4.

---

## 3. Sơ đồ cấu trúc web

```
/                         Trang chủ: đếm ngược tới 15:30 17/12, điểm yếu, "hôm nay làm gì"
├── /on-tap               KHU ÔN TẬP
│   ├── /git              ┐
│   ├── /linux            │ mỗi chủ đề có 4 tab:
│   ├── /docker           │   1. Hiểu   – đồ hoạ tương tác (mục 6)
│   ├── /fastapi-pg       │   2. Nhớ    – flashcard + bảng dễ nhầm (mục 7)
│   ├── /ci-cd            │   3. Luyện  – 50–70 câu checkbox, chấm như đề thật
│   └── /cloud-caddy      ┘   4. Gõ     – bài thực hành có chấm (mục 5)
├── /on-cau-sai           Chỉ các câu đã sai hoặc tích thừa, theo lịch lặp lại
├── /thi-thu              KHU THI THỬ
│   ├── /de/1 … /de/10    50 câu + 2 bài script, đồng hồ, nộp bài, xem lại
│   └── /ket-qua          Lịch sử điểm, điểm theo chủ đề, câu hay sai
└── /so-loi               Sổ lỗi tự động (gộp từ ôn tập và thi thử)
```

Ghép 8 chủ đề ở mục 2.2 thành 6 trang ôn tập: FastAPI + PostgreSQL thành một trang; CI + CD thành một trang; EC2 + Caddy thành một trang. Trong mỗi trang, câu hỏi vẫn gắn nhãn theo chủ đề nhỏ để thống kê.

---

## 4. Ngân hàng câu hỏi

### 4.1 Schema một câu

```json
{
  "id": "docker-023",
  "topic": "docker",
  "subtopic": "image-vs-container",
  "type": "predict",                       // predict | concept | order | diagnose
  "lang": "en",                            // câu hỏi tiếng Anh như đề thật
  "stem": "You run `docker run -d --name web nginx:alpine`, then `docker stop web`, then `docker rm web`. Which statements are true?",
  "code": null,
  "options": [
    "The image nginx:alpine is still present locally",
    "The container's writable layer has been deleted",
    "docker stop converted the container into a new image",
    "All the statements are correct"
  ],
  "answer": [0, 1],
  "explain_vi": "rm xoá container cùng writable layer; image vẫn còn. stop không tạo image.",
  "trap": "all-correct",                   // all-correct | exaggeration | swap | wrong-host | null
  "source": { "file": "week5.pdf", "page": 12 },
  "origin": "midterm|practice|slide|book",
  "difficulty": 2
}
```

### 4.2 Quy tắc nguồn

- Mọi câu **phải** có `source` (tên file + trang hoặc slide). Câu không chỉ ra được nguồn thì không đưa vào.
- Ưu tiên câu gốc: 40 câu MidTerm và 12 câu mới của Practice (`origin: midterm/practice`). Câu sinh thêm phải bám đúng 6 kiểu câu và kiểu đáp án nhiễu ở mục 2.1.
- Đáp án của 12 câu Practice là đáp án tự phân tích, chưa chính thức. Đánh dấu `"verified": false` cho tới khi có đáp án hệ thống. Câu P4 (`cd -`) phải mở lại đề để đọc đúng lệnh.
- Câu từ sách lấy từ bảng "Chi tiết từ sách": mỗi dòng trong bảng sinh ra 1–2 câu.

### 4.3 Số câu

| Trang ôn tập | Số câu | Nguồn chính |
|---|---|---|
| Git | 70 | week01–02, Pro Git ch.1–3, Practice (6 câu) |
| Linux | 60 | week3, TLCL ch.2–4, 6, 9–11, 16 |
| Docker | 65 | week5, Docker Deep Dive ch.4–8, bài Buổi 5 |
| FastAPI + PostgreSQL | 60 | fastapi_llm, week4 |
| CI + CD | 70 | CI.pdf, CD.pdf |
| EC2 + Caddy/HTTPS | 60 | cloudcomputing, reverse_proxy_https, Tóm tắt Buổi 8–10 |
| **Tổng** | **385** | |

Thêm khoảng 20 bài thực hành phủ cả 7 dạng bài trên courses (script bash và bộ file dự án), dùng chung cho ôn tập và thi thử.

### 4.4 Sinh 10 đề thi thử

- Mỗi đề lấy đúng số câu theo cột "Ước lượng đề 50 câu" ở mục 2.2.
- Trong mỗi chủ đề, giữ tỉ lệ kiểu câu: khoảng 55% predict, 30% concept, 15% order/diagnose. Khoảng 20% số câu có bẫy "All…" hoặc phóng đại.
- Bốc câu theo vòng: mỗi câu chỉ xuất hiện ở tối đa 2 trong 10 đề (385 câu đủ cho 500 lượt). Đề 1 và đề 10 chứa nhiều câu MidTerm/Practice gốc nhất, để làm đề "gần thật".
- Script sinh đề có `seed` cố định, nên đề không đổi giữa các lần mở. Thứ tự đáp án được xáo lại mỗi lần làm, giống Moodle.
- Mỗi đề có 2 bài code bốc ngẫu nhiên (có seed) từ toàn bộ kho bài thực hành, thuộc 2 nhóm buổi khác nhau, để 10 đề phủ hết 7 dạng bài.
- Thời gian: 3 giờ như đề thật. Có thêm chế độ "nước rút 60 phút" để luyện tốc độ.

---

## 5. Thực hành code trên web và cơ chế chấm

### 5.1 So sánh 3 phương án

| Phương án | Ưu | Nhược |
|---|---|---|
| A. Giả lập trong trình duyệt (bộ giả lập Git/Linux bằng TypeScript, như file hướng dẫn Git) | Không cần server; minh hoạ từng bước rất đẹp | Phải tự viết lại hành vi của Git và bash; dễ sai ở chi tiết nhỏ; không chạy được Docker |
| B. Container sandbox cho mỗi lần chấm (Ubuntu + git + bash, giống bộ chấm của trường) | Kết quả **đúng như máy chấm thật**; làm nhanh | Cần Docker trên máy; phải giới hạn tài nguyên |
| C. Chỉ kiểm tra tĩnh bằng regex/parser | Rất nhẹ, an toàn | Không biết script có chạy đúng không |

### 5.2 Phương án chốt: B + C, rồi bổ sung A cho phần minh hoạ Git

- **Script bash (Linux, Git):** chạy thật trong container dùng một lần, rồi chấm theo 2 lớp giống trường. Lớp 1 kiểm tra trạng thái cuối bằng một script kiểm tra riêng. Lớp 2 chạy regex `mustUse` trên nội dung bài nộp. Kết quả hiện theo từng tiêu chí Passed/Failed.
- **Dockerfile, compose.yaml, ci.yml, Caddyfile, đoạn FastAPI:** kiểm tra tĩnh (lớp C), theo đúng các tiêu chí chấm tĩnh của Buổi 4–5. Ví dụ: có ≥ 2 dòng `FROM`, có `COPY --from=`, `.dockerignore` có `.env`, YAML có `runs-on`, `uses: actions/checkout@v4`. YAML được parse bằng PyYAML để báo lỗi cú pháp.
- **Build Docker thật (tuỳ chọn, giai đoạn sau):** bật một service `dind` bằng compose profile `docker-lab`. Bài nộp ZIP được build và chạy, rồi gọi `/health`, giống bài Buổi 5.
- **Bộ giả lập Git trong trình duyệt (phương án A):** chỉ dùng cho tab "Hiểu" và chế độ Đoán kết quả, theo đúng file hướng dẫn Git. Muốn kiểm chứng thì chạy cùng chuỗi lệnh ở sandbox B và so sánh `git status -s` và `git log --graph`.

Lý do chọn: kỳ thi chấm bằng container Ubuntu thật. Luyện trên cùng môi trường thì không bị bất ngờ về hành vi, và phần này làm được trong vài giờ. Bộ giả lập đẹp hơn nhưng tốn nhiều ngày, nên để sau kỳ thi.

### 5.3 Giới hạn an toàn cho sandbox

```
docker run --rm --network none --memory 256m --cpus 0.5 --pids-limit 128 \
  --read-only --tmpfs /work:rw,size=20m --workdir /work \
  --user 0 --cap-drop ALL --cap-add CHOWN --cap-add FOWNER --cap-add DAC_OVERRIDE --cap-add SETUID --cap-add SETGID \
  aiptit-runner:latest timeout 20 bash /work/submission.sh
```

- Không có mạng, giới hạn RAM/CPU/số tiến trình, tối đa 20 giây, container bị xoá sau khi chấm.
- Cần quyền root trong container vì đề có `useradd` và `chown`. Bỏ hết capability khác.
- Backend gọi Docker qua `/var/run/docker.sock`. Làm vậy tương đương cho backend quyền root trên máy. Chấp nhận được **chỉ vì** web chạy trên máy cá nhân, bind `127.0.0.1`. Không đưa bản này lên Internet.

Phần thi thử dùng đúng bộ chấm này cho 2 bài script.

---

## 6. Đồ hoạ tương tác

| Chủ đề | Khái niệm | Tương tác | Hiểu ra điều gì |
|---|---|---|---|
| Git | Ba vùng | Kéo thẻ file (có nội dung v1/v2/v3) giữa Working tree → Staging → Repo → Remote; mỗi lần thả hiện lệnh tương ứng | Commit lấy nội dung lúc `add`; `restore` làm mất thay đổi |
| Git | Đồ thị commit | Gõ lệnh, đồ thị SVG cập nhật; nhãn nhánh trượt; HEAD đổi màu khi detached | Nhánh là con trỏ; fast-forward không tạo commit |
| Git | Merge vs rebase | Thanh trượt "trước/sau" cho cùng 2 nhánh: bên trái merge (commit có 2 parent), bên phải rebase (C4') | Snapshot cuối giống nhau, lịch sử khác nhau |
| Git | Xung đột | Khung soạn thảo tô màu khối HEAD / nhánh kia; bấm giữ khối nào thì file đổi theo | Phần trên `=======` là HEAD |
| Git | fetch vs pull | Hai cột local/remote; `fetch` chỉ dời `origin/main`, `pull` dời cả `main` | fetch không đổi working tree |
| Linux | Đường dẫn | Cây thư mục; gõ `cd ..`, `cd -`, `./demo/..`, con trỏ "bạn đang ở đây" di chuyển | Giải câu Q40 bằng hình |
| Linux | Glob | Ô nhập mẫu (`[!ab]*.txt`, `?`, `.[!.]*`); danh sách file sáng lên khi khớp | Phân biệt hoa thường; `*` bỏ qua file ẩn |
| Linux | Quyền | Lưới 3×3 bit rwx bấm bật/tắt, hiện số bát phân và chuỗi `-rwxr-x---`; ô `chmod u+x,g+w,o=r` áp lên lưới | Đổi qua lại số ↔ chữ; umask |
| Linux | Hard link vs symlink | Kéo "xoá file gốc" và xem từng link còn trỏ vào inode hay bị hỏng | Inode, số link trong `ls -l` |
| Linux | Pipe | Xếp các khối `cat → sort → uniq → wc -l`; mỗi khối hiện dữ liệu đi qua | `uniq` cần input đã sort; `tee` |
| Docker | Layer và cache | Kéo thả các dòng FROM/WORKDIR/COPY/RUN/CMD thành Dockerfile; tầng nào tạo layer thì có dữ liệu, tầng metadata hiện 0B; sửa 1 file code thì thấy cache vỡ từ dòng nào | Vì sao COPY requirements.txt trước |
| Docker | Image vs container | Bấm `run` nhiều lần từ 1 image ra nhiều container, mỗi container có writable layer; `stop`/`rm`/`rmi` đổi trạng thái | Không xoá được image khi còn container |
| Docker | Multi-stage | Hai khung stage `build` và `runtime`; kéo file từ stage 1 sang stage 2 bằng `COPY --from`; kích thước image giảm | Chỉ chép thứ cần chạy |
| Docker | `-p host:container` | Kéo dây từ cổng host tới cổng container | Bên trái là host |
| FastAPI | Request journey | Bấm "gửi" một request: Client → Uvicorn → Router → Pydantic (lỗi thì 422) → Depends(get_conn) → PostgreSQL → response_model | Chỗ sinh 422 / 404 / 500 |
| PostgreSQL | NOT NULL, JOIN | Bảng nhỏ chèn dòng; thử `''` và `NULL`; kéo khoá ngoại nối 2 bảng thì kết quả JOIN hiện ra | Q13: `''` vẫn hợp lệ |
| CI | workflow → job → step | Xếp khối lồng nhau; bấm "push" xem runner chạy từng step, chỗ nào đỏ thì dừng | Thứ bậc và cơ chế đỏ/xanh |
| CD | Pipeline CD | Kéo thả: push → test → build → push image → SSH → `compose pull/up`; mỗi khối ghi nó chạy **ở đâu** (runner hay EC2) và dùng secret nào | Q11: `script:` chạy trên EC2 |
| CD | Khoá SSH | Kéo private key và public key vào đúng chỗ: GitHub Secret / runner / `authorized_keys` trên EC2 | Bẫy "đảo vị trí" |
| EC2 | Security Group | Bật/tắt port 22/80/443/8000 và nguồn (My IP, 0.0.0.0/0); thử truy cập từ "máy lạ" xem thành công hay timeout | Tối thiểu quyền |
| Caddy | Reverse proxy + TLS | Luồng Browser → Caddy (443, giải mã TLS) → app (HTTP nội bộ 8000); bật/tắt HTTPS, tắt port 80 thì Let's Encrypt cấp chứng chỉ thất bại | Q5, Q38, Q39 |

Thứ tự làm: các tương tác có liên quan trực tiếp tới câu đã sai ở MidTerm làm trước (Caddy, CD/SSH, image/container, glob, ba vùng Git).

---

## 7. Phương pháp ghi nhớ

1. **Lặp lại ngắt quãng (Leitner 3 hộp):** câu sai vào hộp 1 (hỏi lại sau 10 phút), đúng thì lên hộp 2 (sau 1 giờ), rồi hộp 3 (hôm sau). Lịch lặp lại tính theo phút và giờ, vì chỉ còn 1 ngày tới giờ thi.
2. **Flashcard lật thẻ** cho thuật ngữ tiếng Anh (staging area, runner, writable layer, TLS termination…). Mặt trước tiếng Anh, mặt sau nghĩa ngắn và 1 ví dụ.
3. **Bảng dễ nhầm, xem hai cột cạnh nhau:** `diff` vs `diff --staged`; `restore` vs `restore --staged`; `-d` vs `-D`; fetch vs pull; merge vs rebase; `ls -a` vs `-A`; `>` vs `>>`; hard vs soft link; su vs sudo; image vs container; COPY vs ADD; CMD vs ENTRYPOINT; `-p 8080:80`; Delivery vs Deployment; private vs public key.
4. **Mẹo nhớ:**
   - *chmod*: r=4, w=2, x=1. "**4-2-1, u-g-o**".
   - *umask*: lấy 666 (file) hoặc 777 (thư mục) trừ đi umask.
   - *`-p`*: "**Host trước, Hộp sau**" (host:container).
   - *Luồng HTTPS*: "**B-C-A**" (Browser → Caddy → App).
   - *Thứ bậc CI*: "**W-J-S**" (Workflow > Job > Step), mỗi job một runner.
   - *Script SSH*: "**script chạy ở Server**".
5. **Đoán trước, chạy sau:** mỗi bài thực hành hỏi kết quả **trước** khi chạy lệnh.
6. **Luyện chấm checkbox:** sau mỗi lượt làm, hiện thêm "nếu chỉ tích ô chắc chắn thì được bao nhiêu điểm" để thấy cái giá của việc tích thừa.

---

## 8. Triển khai bằng Docker

### 8.1 Stack

- **Backend:** FastAPI (chính là thứ đang học, nên viết web cũng là ôn bài). Phục vụ API và file tĩnh.
- **Frontend:** HTML + JavaScript thuần + SVG, không cần bước build. Câu hỏi để trong file JSON.
- **Lưu tiến độ:** localStorage (bọc try/catch). Chưa cần cơ sở dữ liệu.
- **Runner:** image Ubuntu có sẵn git và coreutils, được backend gọi qua Docker socket.

### 8.2 Cây thư mục

```
on-thi-ai1308/
├── compose.yaml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt          # fastapi, uvicorn, docker, pyyaml
│   └── app/
│       ├── main.py               # mount /static, include routers
│       ├── routers/questions.py  # GET /api/topics, /api/questions?topic=, /api/exams/{n}
│       ├── routers/grade.py      # POST /api/grade/script, /api/grade/static
│       └── grader/
│           ├── runner.py         # chạy sandbox (mục 5.3)
│           └── static_checks.py  # Dockerfile, YAML, Caddyfile
├── runner/Dockerfile             # FROM ubuntu:24.04 + git
├── data/
│   ├── questions/*.json          # 6 file theo chủ đề
│   ├── tasks/*.json              # 20 bài script: đề, check script, mustUse
│   └── exams/*.json              # 10 đề do script sinh ra
├── tools/build_exams.py          # sinh đề theo mục 4.4
└── web/                          # index.html, on-tap/, thi-thu/, js/, css/
```

### 8.3 compose.yaml (phác thảo)

```yaml
services:
  web:
    build: ./backend
    ports:
      - "127.0.0.1:8000:8000"      # chỉ máy mình truy cập được
    volumes:
      - ./data:/app/data:ro
      - ./web:/app/web:ro
      - /var/run/docker.sock:/var/run/docker.sock
    environment:
      RUNNER_IMAGE: aiptit-runner:latest
    depends_on: [runner-image]

  runner-image:                     # chỉ để build image runner, chạy xong thì thoát
    build: ./runner
    image: aiptit-runner:latest
    command: ["true"]

  dind:                             # tuỳ chọn: build Docker thật cho bài kiểu Buổi 5
    image: docker:27-dind
    privileged: true
    profiles: ["docker-lab"]
```

### 8.4 Chạy

```bash
docker compose up -d --build
```

Mở `http://localhost:8000`. Muốn thêm phần build Docker thật thì chạy `docker compose --profile docker-lab up -d`.

---

## 9. Lộ trình xây dựng

| Giai đoạn | Khi nào | Việc | Xong khi |
|---|---|---|---|
| **0. Tối thiểu cho kỳ thi** | Tối 16/12, ≤ 3 giờ | 1 trang HTML: nạp 52 câu MidTerm + Practice từ JSON, chấm đúng công thức checkbox, có chế độ "ôn câu sai". Runner bash chấm 2 bài Practice_Linux và Practice_Git cộng 4 biến thể | Làm hết 52 câu và nhận điểm đúng như Moodle; 2 script mẫu ra 100% tiêu chí |
| 1. Ngân hàng câu hỏi | Sau thi, 1–2 ngày | Đủ 385 câu có nguồn; `build_exams.py` sinh 10 đề | Mỗi đề có đúng phân bổ ở mục 2.2; không câu nào thiếu `source` |
| 2. Thi thử đầy đủ | 1 ngày | Đồng hồ 3 giờ, 1 câu/trang, nộp bài, xem lại, thống kê theo chủ đề | Làm trọn đề 1 từ đầu tới cuối |
| 3. Kiểm tra tĩnh | 0,5 ngày | Dockerfile/compose/ci.yml/Caddyfile | Bắt được các lỗi chấm của Buổi 5 |
| 4. Tương tác ưu tiên | 2 ngày | 5 tương tác: Caddy, CD/SSH, image/container + layer, glob/cd, ba vùng Git | Mỗi tương tác giải được ít nhất 1 câu MidTerm đã sai |
| 5. Bộ giả lập Git | 3–4 ngày | Theo file hướng dẫn Git, giai đoạn 1–5 | Practice_Git chạy thành 1 level, kết quả khớp sandbox |
| 6. Tương tác còn lại + flashcard | tuỳ thời gian | Phần còn lại của mục 6 và 7 | |

**Với thời gian còn lại trước giờ thi:** nếu không kịp làm Giai đoạn 0, đừng code. Dùng thời gian đó để làm lại lượt Practice theo chiến thuật checkbox, viết lại 2 script từ trí nhớ, và đọc lại phần Caddy.

---

## 9b. Trạng thái (16/12)

Đã làm xong bản đầy đủ trong `on-thi-ai1308/`: 510 câu (74–105 câu mỗi chủ đề, thêm câu bẫy cho từng chủ đề nhỏ), 10 đề, 18 bài code phủ 7 dạng bài, 24 đồ hoạ tương tác, flashcard, bảng dễ nhầm, ôn câu sai, sổ lỗi. Có bản tĩnh deploy được lên Vercel (xem on-thi-ai1308/DEPLOY_VERCEL.md). Lời giải mẫu của cả 18 bài đều đạt 100% tiêu chí qua sandbox.

## 10. Rủi ro và câu hỏi còn mở

| Rủi ro | Cách xử lý |
|---|---|
| Thể thức "50 câu + 2 câu code" chưa được xác nhận | Kiểm tra lại trên courses.ptitai.org hoặc hỏi giảng viên. Web để số câu và số bài code là tham số cấu hình |
| Đáp án 12 câu Practice là tự phân tích | Giữ `verified: false`; cập nhật khi Practice được nộp và có đáp án |
| Câu sinh thêm có thể lệch khỏi slide | Bắt buộc có `source`; đọc lại ngẫu nhiên 10% số câu so với trang nguồn |
| Mount docker.sock cho backend | Chỉ chạy trên máy mình, bind 127.0.0.1; không deploy bản có runner lên Internet |
| Hết thời gian trước kỳ thi | Giai đoạn 0 tối đa 3 giờ; quá giờ thì dừng code và ôn trực tiếp |
| Compose và multi-stage không có trong slide | Gắn nhãn nguồn "bài thực hành Buổi 5 / sách ch.8"; số câu ít |

Câu hỏi còn mở: đề cuối kỳ có cho làm trên máy phòng thi với Moodle giống MidTerm không, và 2 câu code có chấm bằng CAAITE grader giống Practice không?
