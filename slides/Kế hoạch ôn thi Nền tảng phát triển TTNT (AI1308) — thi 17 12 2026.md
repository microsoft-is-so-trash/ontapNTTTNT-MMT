# Kế hoạch ôn thi Nền tảng phát triển TTNT (AI1308)

Nov 28, 2026 · @Gia Khánh

**Thi:** thứ Năm 17/12/2026, 15:30, phòng 509-A3, thực hành trên phòng máy. **Hình thức:** trắc nghiệm tiếng Anh theo kiểu đề mẫu giữa kỳ: khoảng 60% câu đọc code/YAML/lệnh rồi đoán kết quả, câu nhiều đáp án không báo trước, đáp án nhiễu kiểu đảo vị trí (`app.main:app` / `main.app:app`, private key ở runner hay ở EC2). Có câu viết code trực tiếp theo slide: lệnh Git/Linux, SQL, route FastAPI, Dockerfile, compose, workflow YAML, Caddyfile. **Phạm vi:** 10 bộ slide (week01, week02, week3, week4, fastapi\_llm, week5, CI, cloudcomputing, CD, reverse\_proxy\_https), 3 bài tập ex1–ex3 và code mẫu `materials/llm_app`. **Chưa có slide:** đề cương còn tuần 9 (multi-stage build, .dockerignore, tối ưu image) và tuần 10 (Docker Compose, network, volume). Tạm học từ Dockerfile + .dockerignore trong llm\_app và chương 8 Docker Deep Dive; có slide mới thì cập nhật lại mục 2 và 6. **Điểm:** chuyên cần 10%, bài tập 20%, giữa kỳ 20%, cuối kỳ 50%. **Vị trí trong lịch:** thi ngay sau TRR1 (15/12) và trước Triết (19/12). Thời gian ôn chính chỉ có 1,5 ngày, nên phải duy trì đều từ bây giờ.

## 1. Chiến thuật

- **Tay quen hơn đầu nhớ.** Câu code trong đề phải viết đúng cú pháp từ trí nhớ, không có gợi ý tự động hay báo lỗi. Mỗi buổi chạy 2 mạch: (1) 10–15 câu trắc nghiệm lý thuyết, (2) viết tay 1–2 đoạn code trong Ngân hàng code (mục 6) ra giấy hoặc editor trống → chạy thử để tự chấm → sai chỗ nào ghi vào Sổ lỗi.
- **Hai giai đoạn:**
  - Duy trì 29/11 → 14/12: mỗi ngày 30–45 phút, xen giữa các buổi TRR1.
  - Nước rút tối 15/12 → sáng 17/12: toàn thời gian.
- **Trắc nghiệm tiếng Anh:** học thuật ngữ gốc (staging area, detached HEAD, image layer, bind mount, runner, upstream…). Đọc kỹ câu chọn nhiều đáp án ("Select all that apply").
- Dựng sẵn 1 dự án mẫu (FastAPI + Postgres + Dockerfile + compose + GitHub Actions + Caddy) và làm đi làm lại. Dự án này trùng luôn với **final project** (`project.docx`): ≥ 30 commit có nghĩa, feature branch + pull request, giải quyết ≥ 1 merge conflict, image trên Docker Hub, GitHub Actions test → build → deploy, PostgreSQL lưu dữ liệu, địa chỉ HTTPS công khai (Render, Koyeb, Hugging Face Spaces hoặc EC2), README. Bài toán AI gợi ý: phân loại ảnh, phân tích cảm xúc, lọc spam.

## 2. Mức ưu tiên theo chủ đề

| Chủ đề (slide) | Ưu tiên | Phải nắm và viết được từ trí nhớ |
| --- | --- | --- |
| Git (week01–02, ex1–ex2) | ⭐⭐⭐ | init/clone, config 3 cấp, add, commit -m / -a / --amend, status -s, diff / diff --staged, rm / rm --cached, mv, log --oneline --graph --stat -p, reset HEAD \<file>, restore, remote add / -v / show / rename / remove, fetch / pull / push, tag / tag -a + push tag, branch -v / -vv / --merged / --no-merged / -d / -D / --move / -u, switch -c, checkout -b sf origin/serverfix, push --set-upstream, push origin --delete, merge (fast-forward, 3-way), conflict, rebase, rebase --onto |
| Linux (week3, ex3) | ⭐⭐⭐ | pwd, cd, ls -a / -l / -li, đường dẫn tuyệt đối/tương đối, glob, cp -r / -i, mv, mkdir, rm -r, ln và ln -s (inode), pipe sort/uniq/wc/grep/head/tail/tee, > và >>, chmod số và chữ, umask, su và sudo, chown / chgrp, groupadd, usermod -a -G, chmod g+s, ssh-keygen, ssh, scp, rsync, ping / traceroute |
| FastAPI + PostgreSQL (fastapi\_llm, week4) | ⭐⭐⭐ | Status code 2xx/4xx/5xx, REST, JSON, @app.post + BaseModel + response\_model, APIRouter(prefix, tags) + include\_router, Depends(get\_conn), uvicorn app.main:app --reload --port 8000, ASGI vs WSGI, load\_dotenv / BaseSettings, chuỗi DATABASE\_URL, CREATE TABLE, CRUD, REFERENCES + JOIN, asyncpg pool + $1, Alembic, curl -X POST |
| Docker (week5, llm\_app) | ⭐⭐⭐ | client / daemon / registry, image vs container, layer, repository:tag, run --rm / -it / --name / -d / -p / --env-file, ps -a, start -ai, logs, stop, rm, images, image inspect / history, build -t, tag / login / push / pull; Dockerfile: FROM, ENV, WORKDIR, COPY, RUN, USER, EXPOSE, CMD; .dockerignore; multi-stage (chưa có slide) |
| CI (Buổi 7) | ⭐⭐⭐ | workflow / job / step / runner / trigger, ci.yml, pytest + TestClient, cơ chế đỏ/xanh, đọc log |
| CD (Buổi 9) | ⭐⭐⭐ | Delivery vs Deployment, 3 loại secret, masking, docker/login-action + build-push-action, tag latest + commit SHA, needs, appleboy/ssh-action + script, image prune, 2 cách tạo .env trên server, healthcheck, 3 lỗi hay gặp |
| EC2 + Caddy/HTTPS (Buổi 8, 10) | ⭐⭐ | IaaS, AMI, instance, key pair, ssh -i, Security Group (22 chỉ My IP, 80/443 mở 0.0.0.0/0, 8000 không mở), Free Tier; Caddyfile + reverse\_proxy, TLS termination, Let's Encrypt xác minh qua port 80, nip.io / bản ghi A, journalctl -u caddy -f, 3 lỗi cấp chứng chỉ |
| Compose (chưa có slide) | ⭐⭐ | services, build, image, ports, env\_file, depends\_on, volumes; docker compose up -d / pull / down / down -v / logs -f |

FastAPI, CI và CD lên ⭐⭐⭐ vì đề mẫu giữa kỳ hỏi nhiều nhất ở 3 khối này. Git bỏ stash, revert, reset --soft/--hard khỏi danh sách bắt buộc vì slide không dạy.

## 3. Lịch ôn theo ngày

### Giai đoạn 1: duy trì, 30–45 phút/ngày

| Ngày | Chủ đề (slide) | Trắc nghiệm (\~15 phút) | Code viết tay → chạy chấm (\~25 phút) |
| --- | --- | --- | --- |
| CN 29/11 | Git cơ bản (week01) | Ba trạng thái, ba vùng, CVCS vs DVCS, snapshot vs diff, SHA-1, 3 cấp config, blob/tree/commit, 5 việc git clone làm | Làm lại ex1 phần A–B: init → config → add → commit → .gitignore → diff / diff --staged → commit -a → git mv → git rm. Learn Git Branching Main 1–4 |
| T2 30/11 | Git: branch, merge, rebase (week02) | Đoán đồ thị log --oneline --graph; fast-forward vs 3-way; checkout master thì working tree đổi ra sao | Làm lại ex2 phần A và D: tạo nhánh, 3-way merge, rebase experiment rồi fast-forward; tạo conflict và xử lý |
| T3 1/12 | Git: remote, tracking, tag, hoàn tác theo slide | fetch vs pull, origin/master chỉ di chuyển khi fetch, upstream, --merged, -d vs -D, tag nhẹ vs annotated, amend / reset HEAD / restore / rm --cached | ex1 phần C + ex2 phần B–C: đổi tên nhánh local + remote, branch -vv, push tag; rebase --onto master server client. Learn Git Branching Remote |
| T4 2/12 | Linux: điều hướng, file, link, wildcard, pipeline | Glob, > vs >>, đường dẫn tuyệt đối/tương đối, hard link vs symlink (inode, ls -li) | Làm lại ex3 phần A–C. Bandit 0–10 |
| T5 3/12 | Linux: quyền, su/sudo, chown, umask, SSH | Số ↔ rwx, umask ra quyền gì, r/w/x trên thư mục, su vs sudo, khoá public/private nằm ở đâu | ex3 phần D; nhóm music + chmod g+s; ssh-keygen, ssh -i, scp, rsync. Bandit 11–15 |
| T6 4/12 | HTTP, REST, FastAPI, .env, gọi LLM (fastapi\_llm) | Status code, client-server, ASGI vs WSGI, từng phần lệnh uvicorn, 422, lỗi 401 / 429 / timeout khi gọi Gemini, phương án Groq | Viết lại `llm_app/single_file/app.py`: /health + POST /chat + response\_model, load\_dotenv; test bằng curl -X POST và /docs |
| T7 5/12 | Cấu trúc app + PostgreSQL (week4) | routers / schemas / db, Depends, connection pool, ACID, 3 lỗi SQL trong log, vì sao cần migration | CREATE TABLE messages, CRUD, bảng conversations + REFERENCES + JOIN; database.py (create\_pool, get\_conn); router INSERT … RETURNING với $1 $2 |
| CN 6/12 | Docker (week5) + Dockerfile + Compose (\~60 phút) | Image vs container, layer, repository:tag, client/daemon/registry, --rm, -it, -d, start -ai; lệnh nào tạo layer | Viết lại Dockerfile + .dockerignore của `llm_app/completed`; build -t, run --env-file -p; tag / login / push; compose.yaml api + db + volume |
| T2 7/12 | CI (Buổi 7) | workflow / job / step / runner / trigger, cơ chế đỏ/xanh, đọc log | ci.yml + test\_health viết ra giấy rồi push; làm đỏ có chủ đích. Bài tổng hợp lần 1 |
| T3 8/12 | EC2 (Buổi 8) + CD (Buổi 9) | IaaS, AMI, key pair, Security Group tối thiểu quyền, Free Tier; Delivery vs Deployment, 3 loại secret, masking, tag latest vs SHA, vì sao build ở runner | push-image.yml (login-action + build-push-action) và deploy.yml (appleboy/ssh-action, script, image prune, healthcheck) |
| T4 9/12 | Caddy + HTTPS (Buổi 10) | Reverse proxy, TLS termination, Let's Encrypt qua port 80, nip.io, bản ghi A, 3 lỗi cấp chứng chỉ | Caddyfile tối giản; thêm Caddy vào compose, chạy https://localhost |
| T5 10/12 → T2 14/12 | Ôn xen kẽ (ngày TRR1 thì giảm) | 15 câu trộn mọi chương/ngày | 1 đoạn trong Ngân hàng code/ngày. CN 13/12: bài tổng hợp lần 2. Có slide tuần 9–10 thì học vào đây |

Trước mỗi buổi, đọc 10 phút phần tương ứng trong tab Chi tiết từ sách: các chi tiết sách nói kỹ hơn slide và dễ thành câu bẫy (Git 29/11–1/12, Linux 2–3/12, Docker 6/12). Biến mỗi dòng thành 1 câu đúng/sai rồi ghi câu sai vào Sổ lỗi.

### Giai đoạn 2: nước rút

| Thời gian | Trắc nghiệm | Code viết tay |
| --- | --- | --- |
| **Tối 15/12** (sau khi thi TRR1) | Đọc lướt toàn bộ slide, ghi thuật ngữ tiếng Anh; 20 câu trộn. Nộp chứng chỉ TOEIC nếu đã có | Đọc lại Ngân hàng code, đánh dấu đoạn còn yếu |
| **Sáng 16/12** | Làm đề giữa kỳ, bấm giờ | Viết lại toàn bộ đoạn Git + Linux từ trí nhớ, chạy chấm |
| **Chiều 16/12** | 20 câu Docker + CI/CD | Bài tổng hợp ≤ 60 phút |
| **Tối 16/12** | Chữa câu sai đề giữa kỳ; 15 câu FastAPI, EC2, HTTPS | Viết tay `main.py`, workflow CI/CD, Caddyfile |
| **Sáng 17/12** | Đọc cheat sheet (mục 4) + sổ lỗi | Đọc Ngân hàng code (mục 6). Không học chủ đề mới |
| **15:30 17/12** | Thi |  |

## 4. Cheat sheet tự kiểm tra (trả lời được hết trước ngày thi)

- `git reset HEAD <file>`, `git restore <file>`, `git rm --cached <file>`, `git commit --amend` khác nhau thế nào? Lệnh nào làm mất hẳn thay đổi chưa commit?
- git fetch khác git pull thế nào? Merge khác rebase thế nào? Fast-forward xảy ra khi nào? Vì sao không rebase nhánh đã push?
- `git branch <name>` có chuyển sang nhánh mới không? HEAD là gì? Commit có 0, 1, 2 parent là loại nào? Tag có được push mặc định không?
- chmod 754 cho ra quyền gì? umask 0022 thì file mới có quyền gì? Vì sao file .pem phải để chmod 400? w trên thư mục cần thêm quyền gì?
- Hard link khác symlink thế nào (inode, xoá file gốc, liên filesystem)? `>` khác `>>` khác `|` thế nào? su khác sudo?
- 422 khác 401, 404, 500, 502 thế nào? `Depends(get_conn)` làm gì? Vì sao cần connection pool? ASGI khác WSGI? Đọc được 3 lỗi SQL: connection refused, relation does not exist, invalid input syntax?
- Image khác container thế nào? Lệnh nào trong Dockerfile tạo layer, lệnh nào chỉ thêm metadata? Vì sao COPY requirements.txt trước rồi mới COPY code? Vì sao cần `--host 0.0.0.0`? Vì sao image không được chứa .env?
- `-p 8080:80`: bên nào là port của host? Trong compose service gọi nhau bằng gì? Named volume khác bind mount?
- CI khác CD? Continuous Delivery khác Continuous Deployment? 3 loại secret? Tag latest khác tag SHA? Vì sao build ở runner chứ không build trên EC2? Private key nằm ở đâu, public key nằm ở đâu? `needs:` dùng để làm gì?
- Reverse proxy làm gì (định tuyến, TLS termination)? Vì sao Let's Encrypt cần tên miền và port 80? Port 22, 80, 443, 8000 mở cho ai? IaaS là gì?

## 5. Tài nguyên

- **Slide:** thư mục `slides/` (week01, week02, week3, week4, week5, fastapi\_llm, CI, CD, reverse\_proxy\_https) + `cloudcomputing_compressed.pdf` (Buổi 8), và đề giữa kỳ.
- **Bài tập:** `exercises/ex1.docx` (Git cơ bản + remote), `ex2.docx` (branch, merge, rebase, PR), `ex3.docx` (Linux: file, link, pipeline, quyền). Làm lại từ đầu như bài lab.
- **Code mẫu:** `materials/llm_app/single_file` (Buổi 3) và `materials/llm_app/completed` (Buổi 4: core/config.py, db/database.py, routers, schemas, Dockerfile, .dockerignore). Đây là mẫu chuẩn cho câu viết code.
- **Sách tra thêm khi slide nói ngắn:** Pro Git (Getting Started, Git Basics, Git Branching); The Linux Command Line (ch.1–4, 6, 9, 16); Docker Deep Dive (ch.5–8, multi-stage ở ch.8; sách không có chương Compose).
- **Luyện thêm:** Learn Git Branching, OverTheWire Bandit, Docker Docs – Get started, GitHub Actions – Quickstart, FastAPI Tutorial.

Tóm tắt các chương sách ứng với slide, kèm số trang: Chi tiết từ sách

## 6. Phương án luyện tập thực hành theo từng phần

Mỗi phần có 3 mức luyện. Đi lần lượt A → B → C; chỉ coi là xong một phần khi qua được mức C.

Kế hoạch luyện tập chi tiết 11–16/12 (video, web luyện tập, bài tập tự làm): Luyện tập – FastAPI, Postgres, Docker và Luyện tập – CI/CD, EC2

- **A. Online, không cần cài gì:** khởi động, ôn nhanh lúc rảnh 15 phút.
- **B. Lab trên máy mình:** mức chính, giống phòng thi nhất (WSL/Ubuntu + Docker + VS Code).
- **C. Kiểm tra từ máy trắng:** không xem tài liệu, bấm giờ, đối chiếu tiêu chí "Đạt khi". Sai chỗ nào ghi ngay vào Sổ lỗi (mục 7).

Lưu ý: slide buổi 10 dùng **Caddy** (Caddyfile + `reverse_proxy`) chứ không phải Nginx. Ưu tiên luyện Caddy; Nginx chỉ để biết thêm.

### Ngân hàng code phải viết được từ trí nhớ (cho câu code trong đề trắc nghiệm)

Mỗi dòng dưới đây lấy từ slide cô đã upload. Đạt khi viết đúng cú pháp trong ≤ 3 phút mỗi đoạn, không nhìn tài liệu, chạy thử không lỗi.

| Chủ đề | Phải viết được | Dạng câu dễ gặp |
| --- | --- | --- |
| Git | init, clone, config --global user.name/user.email, add, commit -m / -a -m / --amend, status / -s, diff / --staged, rm / rm --cached, mv, log --oneline --graph --all --stat, `reset HEAD <file>`, `restore <file>`, remote add / -v / show, fetch, pull, `push origin <branch>`, tag v1.0 / tag -a v1.0 -m + push origin v1.0, branch / -v / -vv / --merged / --no-merged / -d / -D / --move / -u, switch -c / checkout -b, checkout -b sf origin/serverfix, push --set-upstream, push origin --delete, merge, rebase, rebase --onto master server client, mẫu .gitignore | Điền lệnh còn thiếu; đoán đồ thị commit; đoán output git status / branch --merged |
| Linux | pwd, cd .. / \~ / -, ls -a / -l / -li, cp -r / -i, mv, mkdir, rm -r, ln, ln -s, glob (*, ?, \[abc\], \[!x\], \[\[:upper:\]\], .\[!.\]*), pipe sort / uniq / wc / grep / head / tail / tee, `>` `>>` `2>`, chmod số và chữ, umask, su -, sudo, chown user:group / :group, chgrp, groupadd, usermod -a -G, chmod g+s, ssh-keygen, ssh -i, scp, rsync -av, df -h | Viết 1 dòng lệnh theo yêu cầu; quyền sau chmod/umask là gì; ls -li sau khi xoá file gốc |
| FastAPI + .env | FastAPI(), @app.get / @app.post, BaseModel + Field(min\_length=1), response\_model=, `APIRouter(prefix="/chat", tags=["chat"])` + include\_router, `Depends(get_conn)`, `HTTPException(status_code=404, detail=...)`, uvicorn app.main:app --reload --port 8000, load\_dotenv() + os.getenv("DATABASE\_URL"), BaseSettings + env\_file=".env", TestClient + assert response.status\_code == 200, `curl -X POST -H "Content-Type: application/json" -d '{"message": "hi"}'` | Điền chỗ trống trong route; tìm lỗi Pydantic; đoán JSON và status code (422 / 404 / 502) |
| PostgreSQL | postgresql://user:secret@localhost:5432/chatdb; CREATE TABLE với SERIAL PRIMARY KEY, VARCHAR(20) NOT NULL, TEXT, TIMESTAMP DEFAULT now(); INSERT / SELECT … ORDER BY / UPDATE / DELETE; REFERENCES + JOIN … ON; asyncpg.create\_pool(dsn=..., min\_size=2, max\_size=10); conn.fetchrow / fetch với $1 $2; INSERT … RETURNING; alembic revision --autogenerate -m … / alembic upgrade head | Chuỗi kết nối sai ở đâu; câu JOIN trả về gì; log nào ứng với lỗi nào |
| Dockerfile + CLI | FROM python:3.12-slim, ENV, WORKDIR /app, COPY requirements.txt . → RUN pip install -r requirements.txt → COPY . ., RUN useradd + USER appuser, EXPOSE 8000, `CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`; .dockerignore (.env, .git, \_\_pycache\_\_/); multi-stage FROM … AS build + COPY --from=build; docker run --rm / -it --name / -d -p 8080:80 / --env-file .env, ps -a, start -ai, logs, exec -it, stop, rm, images, image inspect / history, build -t chatbot-api:1.0 ., tag, login --username, push, pull | Sắp xếp lại Dockerfile cho cache tốt; lệnh nào tạo layer; nghĩa của -p 8080:80; repository vs tag |
| Compose | services, build, image, ports, env\_file, depends\_on, volumes (named); docker compose up -d --build / pull / down / down -v / logs -f | Điền khoá YAML còn thiếu; vì sao gọi DB bằng tên service |
| CI (ci.yml) | name: CI, on: push / pull\_request, jobs → test → runs-on: ubuntu-latest, steps: uses: actions/checkout@v4, actions/setup-python@v5 + with: python-version: "3.12", run: pip install -r requirements.txt, pytest, docker build -t chat-app . | Điền chỗ trống; chỉ ra step nào làm workflow đỏ |
| CD (push-image.yml, deploy.yml) | on: push: branches: \[main\], needs:, docker/login-action@v3 với username / password = `${{ secrets.DOCKERHUB_USERNAME }}` / DOCKERHUB\_TOKEN, docker/build-push-action@v5 với tag latest + `${{ github.sha }}`, appleboy/ssh-action@v1.0.3 với host / username / key = EC2\_HOST / EC2\_USERNAME / EC2\_SSH\_KEY, script: cd /home/ubuntu/app → docker compose pull → docker compose up -d → docker image prune -f, healthcheck `curl -f http://${{ secrets.EC2_HOST }}:8080/health \|\| exit 1` | Sắp thứ tự job/step; secret nào dùng ở step nào; private key ở runner hay ở EC2 |
| EC2 + Caddy | chmod 400 my-key.pem, `ssh -i my-key.pem ubuntu@<IP>`, sudo usermod -aG docker ubuntu, sudo nano /etc/caddy/Caddyfile, `<IP>.nip.io { reverse_proxy localhost:8000 }`, sudo systemctl reload caddy, sudo journalctl -u caddy -f, `curl -v https://<tên-miền>` | Viết Caddyfile; mở port nào cho ai trong Security Group; đọc lỗi cấp chứng chỉ |

**Cách luyện câu code** (đổi dạng mỗi ngày): điền chỗ trống trong code mẫu · viết hoàn chỉnh từ đề bài · tìm và sửa lỗi trong đoạn có sẵn · đọc code rồi đoán kết quả. Viết trên giấy hoặc editor đã tắt gợi ý tự động, rồi mới chạy để chấm. Có thể nhờ Claude ra đề theo cả 4 dạng cho từng chương.

### Git (Chương 1–2: ba trạng thái, commit, branch, merge, remote, rebase)

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | Learn Git Branching | Main: Introduction Sequence, Ramping Up (HEAD, ^, \~). Remote: Push & Pull. Phần reset/revert, cherry-pick, rebase -i nằm ngoài slide, chỉ làm cho biết | Qua mỗi cấp với số lệnh ≤ số lệnh mẫu |
| B1 | ex1 phần A–B: repo "ba trạng thái" | Tạo notes.txt, todo.txt, draft.md; stage 2 file; sau mỗi lệnh chạy git status và git diff / git diff --staged; commit -a; git mv draft.md README2.md; git rm todo.txt | Đoán đúng output git status trước khi chạy; giải thích vì sao commit -a chỉ ăn file đã tracked |
| B2 | Repo "hotfix" (kịch bản slide week02) + ex2 phần A | Trên master tạo nhánh iss53, commit 2 lần; quay về master tạo hotfix, commit, merge (fast-forward); merge iss53 vào (3-way); xoá bằng -d, thử -d với nhánh chưa merge để thấy lỗi rồi dùng -D | git log --oneline --graph --all khớp với hình vẽ tay |
| B3 | Conflict có chủ đích + ex2 phần D | 2 nhánh cùng sửa một dòng → merge → sửa marker <<<<<<< → commit. Làm lại bằng rebase + rebase --continue; rebase experiment lên master rồi fast-forward | Xử lý xong trong ≤ 5 phút, so sánh được hình dạng lịch sử merge vs rebase |
| B4 | Remote thật trên GitHub (ex1 phần C, ex2 phần B–C) | git remote add origin, git push -u origin main; sửa README trên web rồi git fetch (xem origin/main di chuyển) → git pull; đổi tên nhánh bằng branch --move + push --set-upstream + push origin --delete; branch -vv; mở pull request | Giải thích được vì sao origin/main chỉ di chuyển khi fetch/pull |
| B5 | Hoàn tác và tag theo slide | commit --amend thêm file quên; git reset HEAD \<file> để unstage; git restore \<file> bỏ thay đổi; git rm --cached rồi thêm vào .gitignore; tag nhẹ và tag -a, push tag; config --global vs local. Ngoài slide (tuỳ chọn): reset --soft/--hard, revert, stash | Nói đúng file đang ở vùng nào sau mỗi lệnh |
| C | Máy trắng, 15 phút | Từ thư mục rỗng: init → .gitignore (bỏ .env, \_\_pycache\_\_/) → 3 commit → 1 nhánh feature → conflict → giải quyết → push lên GitHub | Xong ≤ 15 phút, không tra cứu |

Cách học lý thuyết Git trước khi luyện, 6 bài lab chi tiết và đề tự kiểm tra: Git chuyên sâu

### Linux & SSH (shell, điều hướng, wildcard, pipeline, quyền, sudo, ssh/scp)

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | OverTheWire Bandit | Cấp 0–15: vừa luyện ssh, ls -a, find, grep, sort \| uniq, file ẩn, quyền | Ghi lại lệnh giải từng cấp vào 1 file ghi chú |
| B1 | "Thợ săn wildcard" | mkdir -p lab/{a,b} rồi touch Data001 Data01 BACKUP.123 report.txt .hidden Xfile; viết glob chọn đúng: \*.txt, Data???, \[abc\]\*, BACKUP.\[0-9\]\[0-9\]\[0-9\], \[\[:upper:\]\]\*, .\[!.\]\*. Kiểm tra bằng ls | Đoán trước kết quả, đúng ≥ 5/6 |
| B2 | ex3 phần A–B: file và link | mkdir ex3, dir1, dir2; cp và cp -i; mv đổi tên và di chuyển; 3 hard link Hi-hard, 1 symlink Hi-sym; xoá Hi.txt rồi chạy ls -li | Giải thích được cột inode, số link và vì sao symlink bị hỏng còn hard link thì không |
| B3 | Pipeline (ex3 phần C) | ls /bin /usr/bin \| sort \| uniq \| wc -l; … \| grep zip; head -5, tail -5, wc trên file 30 dòng; ls \| tee full\_listing.txt; thử >, >>, 2> | Phân biệt được stdout/stderr và > vs >> |
| B4 | Quyền (ex3 phần D) | secret.txt 600, shared.txt 664, public.txt 777; tự đổi qua lại 644, 755, 754, 400 và dạng chữ u+x, go+rx, o-rw; xem umask, tạo file mới với umask 0022 và 0002 | Chuyển số ↔ rwx trong đầu, giải thích được quyền file mới từ umask |
| B5 | Nhóm dùng chung (ví dụ slide) | sudo groupadd music, useradd 2 user, usermod -a -G music, thư mục chung + chown :music + chmod g+s; su - \<user> để thử ghi file | User trong nhóm ghi được, user ngoài nhóm bị chặn |
| B6 | SSH bằng khoá | Container ubuntu cài openssh-server, hoặc SSH vào localhost: ssh-keygen, chép public key vào \~/.ssh/authorized\_keys, ssh -i, scp và rsync -av; cố ý để private key 644 để thấy lỗi "UNPROTECTED PRIVATE KEY" rồi sửa thành 400 | Đăng nhập không cần mật khẩu, giải thích được khoá nào ở đâu |
| C | 10 câu, 10 phút | Nhờ bạn (hoặc Claude) ra 10 yêu cầu kiểu "tạo symlink tới thư mục X rồi đếm file trong đó", "cho group đọc + chạy, others không gì"; trả lời bằng 1 dòng lệnh | ≥ 8/10 đúng ngay lần đầu |

### FastAPI + .env + PostgreSQL (Buổi 3 và Chương 4)

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | FastAPI Tutorial | Đọc và gõ lại: First Steps, Path Parameters, Query Parameters, Request Body | Mở được /docs, bấm Try it out → Execute từng route |
| B1 | API không có DB (Buổi 3, `llm_app/single_file`) | GET /health trả {"status":"ok"}; POST /chat với ChatRequest(message: str) và response\_model=ChatResponse; call\_llm trả chuỗi giả (không cần Gemini key). Gửi body sai kiểu để thấy 422; test bằng curl -X POST -H -d | Giải thích được 200 / 401 / 404 / 422 / 429 / 500 / 502 là lỗi bên nào |
| B2 | Tách cấu trúc (week4, `llm_app/completed`) | main.py (include\_router, lifespan), routers/chat.py (APIRouter prefix="/chat"), schemas/chat.py, db/database.py, core/config.py (BaseSettings); chạy uvicorn app.main:app --reload --port 8000 | Nói đúng từng phần của lệnh uvicorn và vai trò của từng thư mục |
| B3 | .env | DATABASE\_URL=postgresql://user:secret@localhost:5432/chatdb trong .env, đọc bằng load\_dotenv() + os.getenv, ném RuntimeError nếu thiếu; làm lại bằng BaseSettings; thêm .env vào .gitignore rồi kiểm tra git status | Xoá biến trong .env thì app báo lỗi rõ ràng khi khởi động |
| B4 | SQL (week4) | Chạy Postgres bằng docker run -e POSTGRES\_PASSWORD=... -p 5432:5432 postgres:16, vào psql: CREATE TABLE messages (SERIAL PRIMARY KEY, …, created\_at DEFAULT now()); 4 lệnh CRUD; tạo conversations, ALTER TABLE … REFERENCES, viết câu JOIN theo slide. Cố ý gây 3 lỗi: connection refused, relation does not exist, invalid input syntax | Viết đúng câu JOIN không nhìn slide; đọc log là biết lỗi nào |
| B5 | Kết nối Postgres từ app | asyncpg.create\_pool khi khởi động (lifespan), get\_conn + Depends; POST /chat lưu tin bằng INSERT … RETURNING với $1 $2, GET /chat/history đọc lại; HTTPException 404 khi không có conversation. Tuỳ chọn: alembic revision --autogenerate + alembic upgrade head | Khởi động lại server vẫn đọc được tin cũ (mục tiêu của week4) |
| B6 | Test | Viết test\_health bằng TestClient như slide CI, chạy pytest; cố ý sửa route cho trả 500 để thấy test đỏ | Test xanh/đỏ đúng kỳ vọng |
| C | Máy trắng, 30 phút | Từ thư mục rỗng dựng lại B2 + B3 + B5 + B6 | Chạy được, test xanh, không tra cứu |

### Docker & Compose (image, layer, container, Dockerfile, registry, volume, network)

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | Docker Docs – Get started | Làm theo phần Docker concepts → Building images | Giải thích được client / daemon / registry |
| B1 | Vòng đời container (theo slide week5) | docker run --rm hello-world (nói được 6 bước); docker run -it --name ubuntu-lab ubuntu:24.04 bash → thoát → docker ps -a → docker start -ai ubuntu-lab → docker rm; docker run -d --name web -p 8080:80 nginx:alpine, curl localhost:8080; logs, stop, rm, docker images nginx | Nói được vì sao container dừng khi tiến trình chính kết thúc và vì sao image còn sau khi rm container |
| B2 | Soi image | docker pull nginx:alpine, docker images, docker image inspect, docker image history; chỉ ra repository vs tag | Chỉ ra lệnh nào tạo layer có dữ liệu (FROM, RUN, COPY), lệnh nào chỉ metadata (ENV, WORKDIR, EXPOSE, CMD) |
| B3 | Dockerfile của `llm_app/completed` | Viết lại từ trí nhớ: FROM python:3.12-slim → ENV → WORKDIR /app → COPY requirements.txt . → RUN pip install → COPY . . → RUN useradd + USER appuser → EXPOSE 8000 → CMD uvicorn … --host 0.0.0.0. Viết .dockerignore (.env, .git, \_\_pycache\_\_/, .venv/). Build 2 lần, sửa 1 dòng code rồi build lần 3 để thấy cache; đảo thứ tự COPY để thấy cache mất | Giải thích được layer cache, vì sao cần --host 0.0.0.0, vì sao không chạy bằng root |
| B4 | Multi-stage (chưa có slide, Docker Deep Dive ch.8) | Stage 1 FROM python:3.12 AS build cài thư viện; stage 2 FROM python:3.12-slim, COPY --from=build; so kích thước bằng docker images | Nói được multi-stage giảm kích thước image nhờ đâu |
| B5 | Lỗi hay gặp | Cố ý: quên -p (không vào được), sai tên module trong CMD (container thoát ngay → đọc docker logs), trùng cổng 8080, thiếu biến trong .env (exit code 1) | Tự tìm ra nguyên nhân từ log trong ≤ 2 phút |
| B6 | Registry (slide week5) | docker build -t chatbot-api:1.0 ., docker run --rm --name chatbot-api -p 8000:8000 --env-file .env chatbot-api:1.0; docker login --username, docker tag chatbot-api:1.0 \<user>/chatbot-api:1.0, docker push; xoá image local rồi docker pull lại | Image kéo về chạy giống hệt; giải thích vì sao phải tạo .env riêng trên máy kia |
| B7 | Compose api + db (chưa có slide) | compose.yaml gồm api (build ., env\_file: .env, depends\_on: db) và db (postgres:16, named volume pgdata). Trong .env dùng host db thay cho localhost. docker compose up -d --build, ps, logs -f api, down rồi up (dữ liệu còn), down -v (dữ liệu mất) | Giải thích được vì sao localhost trong container không phải máy host |
| C | Máy trắng, 25 phút | Viết lại Dockerfile + .dockerignore + compose cho app ở mục FastAPI, không nhìn mẫu | curl POST rồi GET qua cổng host thấy dữ liệu |

### CI và CD với GitHub Actions (Buổi 7 và 9)

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | GitHub Actions – Quickstart và các khoá Actions trên GitHub Skills | Làm workflow quickstart trên 1 repo thử | Chỉ ra được workflow / job / step / runner / trigger trong file |
| B1 | ci.yml theo slide Buổi 7 | .github/workflows/ci.yml: on: push + pull\_request, job test runs-on: ubuntu-latest, steps actions/checkout@v4 → actions/setup-python@v5 (3.12) → pip install -r requirements.txt → pytest → docker build -t chat-app . | Lần push đầu tiên xanh |
| B2 | Làm đỏ có chủ đích | Lần lượt: test assert sai, thiếu thư viện trong requirements.txt, Dockerfile gõ sai lệnh, YAML thụt đầu dòng sai | Với mỗi lần đỏ, đi Actions → lần chạy → job → step và chỉ đúng dòng log gây lỗi |
| B3 | Pull request chặn merge | Tạo nhánh, mở PR có test đỏ, xem PR bị đánh dấu fail; bật branch protection yêu cầu check xanh | PR đỏ không merge được |
| B4 | push-image.yml (Buổi 9) | Tạo DOCKERHUB\_USERNAME, DOCKERHUB\_TOKEN (Access Token, không dùng mật khẩu thật) ở Settings › Secrets and variables › Actions; on: push: branches: \[main\]; docker/login-action@v3 với `${{ secrets.* }}`; docker/build-push-action@v5 gắn 2 tag latest + `${{ github.sha }}`. Thử echo 1 secret để thấy \*\*\* | Image mới xuất hiện trên Docker Hub với 2 tag sau mỗi push |
| B5 | deploy.yml qua SSH (khi có EC2) | Job deploy needs: build-push, appleboy/ssh-action@v1.0.3 với EC2\_HOST, EC2\_USERNAME, EC2\_SSH\_KEY (dán cả dòng BEGIN/END của .pem); script cd /home/ubuntu/app → ghi .env từ secrets → docker compose pull → docker compose up -d → docker image prune -f; step healthcheck curl -f …/health \|\| exit 1 | Push code → vài phút sau app trên EC2 đã đổi, healthcheck xanh |
| C | Đọc và viết tay, 15 phút | Viết ra giấy cả pipeline test → build-push → deploy rồi so với file đã chạy. Trả lời: Delivery khác Deployment; 3 loại secret (Organization / Repository / Environment); vì sao build ở runner; nguyên nhân Permission denied (publickey), Docker login failed, container exit 1 / 137 | Đúng cú pháp, đúng thứ tự needs |

### EC2, reverse proxy Caddy, HTTPS (Buổi 8 và 10)

Không có tài khoản AWS vẫn luyện được gần hết bằng phương án B2–B3 trên máy mình; phần Let's Encrypt thật chỉ làm được với máy có IP công khai.

| Mức | Phương án | Bài cụ thể | Đạt khi |
| --- | --- | --- | --- |
| A | Vẽ tay | Vẽ lại luồng: trình duyệt → DNS (bản ghi A / nip.io) → :443 Caddy (TLS termination) → :8000 api → db; ghi port nào mở trong Security Group (22 chỉ My IP, 80 và 443 mở 0.0.0.0/0, 8000 không mở) | Vẽ đúng không nhìn slide |
| B1 | EC2 thật (nếu có AWS) | Launch instance: chọn AMI Ubuntu, loại máy Free Tier, tạo key pair, Security Group; chmod 400 my-key.pem; ssh -i my-key.pem ubuntu@\<IP>; cài Docker + Compose, sudo usermod -aG docker ubuntu; đưa mã nguồn + compose lên và docker compose up -d; gọi API qua HTTP. Stop/terminate ngay khi xong | Gọi được /health qua IP công khai |
| B2 | "EC2 giả" trên máy mình | Dùng container Ubuntu có SSH (mục Linux B6) hoặc 1 máy ảo làm "server": SSH vào, cài Docker, chạy stack. Luyện đúng chuỗi lệnh như B1 | Thuộc chuỗi lệnh, không tra cứu |
| B3 | Caddy trên máy mình | Thêm service caddy (image caddy:2, ports 80:80 và 443:443, mount ./Caddyfile:/etc/caddy/Caddyfile) vào compose. Caddyfile: localhost { reverse\_proxy api:8000 }. Caddy tự cấp chứng chỉ nội bộ cho localhost, dùng curl -k https://localhost/health | https://localhost trả về API, bỏ cổng 8000 khỏi ports của api mà vẫn chạy |
| B4 | HTTPS thật với nip.io (cần EC2) | sudo nano /etc/caddy/Caddyfile: \<IP>.nip.io { reverse\_proxy localhost:8000 } → sudo systemctl reload caddy → mở trình duyệt thấy ổ khoá; curl -v https://&#60;IP>.nip.io xem chứng chỉ và hạn; thử đóng port 80 để thấy cấp chứng chỉ lỗi, đọc sudo journalctl -u caddy -f | Ổ khoá xanh; giải thích được vì sao Let's Encrypt cần tên miền và port 80 |
| C | Tra lỗi, 10 phút | Tự trả lời các tình huống trong slide: SSH timeout (Security Group chặn 22), "Permissions too open" (.pem), IP đổi sau khi restart (không có Elastic IP), 3 lỗi chứng chỉ (port 80 đóng, bản ghi A / nip.io sai IP, chạm rate limit) | Mỗi lỗi nêu được nguyên nhân + lệnh kiểm tra |

### Bài tổng hợp: dựng lại dự án mẫu từ thư mục rỗng (mục tiêu ≤ 60 phút, không tính EC2)

Làm bài này vào 7/12 (sau khi xong CI/CD), 13/12 và chiều 16/12. Ghi thời gian từng mốc để thấy phần nào còn chậm.

1. `git init`, `.gitignore`, commit đầu tiên, tạo repo GitHub và push (5 phút).
2. App FastAPI: `/health`, `POST /chat`, `GET /messages`, schema Pydantic, đọc `DATABASE_URL` từ `.env` (15 phút).
3. `test_health` với pytest, chạy xanh ngay trên máy (5 phút).
4. Dockerfile + `compose.yaml` (api + db + volume), `docker compose up -d --build`, kiểm tra bằng `curl` (15 phút).
5. `ci.yml` (test + build), push, workflow xanh (10 phút).
6. Thêm Caddy vào compose, `https://localhost` chạy (10 phút).
7. Tuỳ chọn khi có AWS: job push Docker Hub + deploy SSH lên EC2, HTTPS bằng nip.io. Không có AWS thì deploy lên Render, Koyeb hoặc Hugging Face Spaces như final project cho phép.

### Luyện trắc nghiệm tiếng Anh

- **Làm lại đề giữa kỳ** 2 lần (16/12 và 1 lần trong tuần 9–14/12), câu sai ghi vào Sổ lỗi.
- **Tự ra đề từ slide:** mỗi chương chọn 5 slide "Summary" / "Key idea", biến mỗi gạch đầu dòng thành 1 câu đúng/sai. Ví dụ: "Git stores data as a series of diffs" (sai: snapshots); "`git branch <name>` also switches to the new branch" (sai).
- **Câu "Select all that apply":** với mỗi nhóm lệnh, liệt kê mọi phát biểu đúng. Ví dụ "Which are advantages of DVCS?", "Which ports should be open to 0.0.0.0/0?".
- **Đoán output:** cho một chuỗi lệnh Git hoặc `ls -l`, hỏi kết quả. Đây là dạng dễ ra đề nhất từ slide (ví dụ "what happens if we run `git checkout master`?").
- **Nhờ Claude ra 20 câu/chương** bằng tiếng Anh theo đúng slide, chấm và giải thích câu sai.

## 7. Sổ lỗi

| Ngày | Chủ đề | Câu/lệnh sai | Đúng phải là |
| --- | --- | --- | --- |
|  |  |  |  |

Danh sách trang Linux cần đọc: Linux – trang cần đọc

Phân tích cấu trúc đề (trắc nghiệm + thực hành): Cấu trúc đề thi

# Cấu trúc đề thi (phân tích từ đề giữa kỳ 6/11)

Nguồn: bài MidTerm trên courses.ptitai.org (AI1308\_CT01), lần làm 1, điểm 26,17/40. Phần tự luận lấy theo 5 bài thực hành Buổi 1–5 trên cùng trang.

## A. Phần trắc nghiệm

### Hình thức

- **40 câu, mỗi câu 1 điểm**, tiếng Anh, 4 phương án a–d. Bài giữa kỳ cho làm trong khoảng 3 tiếng (13:00–16:00), bạn làm hết 71 phút.
- **Mọi câu đều cho chọn nhiều đáp án và chấm điểm từng phần.** Câu chỉ có 1 đáp án đúng mà chọn thừa thì bị trừ (Q4, Q15, Q25 chỉ được 0,5). Câu nhiều đáp án mà chọn thiếu hoặc sai một ý cũng chỉ được điểm lẻ (0,5 hoặc 0,67).
  - Câu hỏi dạng *"Which statements…"*, *"Which statement(s)…"*, *"Which responsibilities…"* thường có 2–3 đáp án đúng.
  - Câu hỏi dạng *"Which … best / most directly / What is the result"* thì **chỉ chọn 1**.
- **Bẫy đáp án "All the statements are correct"** (Q37): chỉ chọn khi đã kiểm tra từng ý. Phương án kiểu "tự động sửa mọi lỗi" hay "đảm bảo đúng logic" gần như luôn sai.

### Phân bố chủ đề (40 câu)

| Chủ đề | Số câu | Câu trong đề | Bạn làm đúng |
| --- | --- | --- | --- |
| CI (GitHub Actions) | 7 | 4, 7, 10, 30, 33, 36, 37 | 5,0/7 |
| Docker | 6 | 12, 14, 20, 22, 32, 35 | 3,5/6 |
| FastAPI + Pydantic + test | 6 | 6, 8, 19, 25, 28, 29 | 5,2/6 |
| HTTPS + reverse proxy (**Caddy**, Let's Encrypt) | 6 | 1, 3, 5, 15, 38, 39 | 2,5/6 |
| CD + EC2 + SSH | 4 | 11, 17, 27, 31 | 3/4 |
| Git | 4 | 2, 18, 21, 34 | 3/4 |
| Linux (wildcard, cd/mv) | 4 | 16, 24, 26, 40 | 2/4 |
| PostgreSQL (SQL, connection string) | 3 | 9, 13, 23 | 2/3 |

⚠️ Reverse proxy trong môn dùng **Caddy**, không phải Nginx. Ở tab chính, mọi chỗ ghi Nginx bạn hiểu là Caddy.

### 6 kiểu câu hỏi lặp lại

1. **Đọc code/cấu hình rồi đoán kết quả:** YAML workflow (trigger, `secrets`, `ssh-action` chạy ở đâu), SQL `CREATE TABLE`/`INSERT`, Pydantic model + `response_model`, `APIRouter(prefix=…)`, lệnh `uvicorn module:biến`.
2. **Chuỗi lệnh shell → trạng thái cuối:** `mkdir`/`mv`, `cd ..` rồi `pwd`, `docker run --rm`, `docker stop`.
3. **Khớp wildcard:** `?` (đúng 1 ký tự), `*`, `[!ab]` (không phải a/b), và file ẩn bắt đầu bằng `.` không khớp với `*`.
4. **Khái niệm "vai trò / mục đích":** staging area, branch, image vs container, layer, runner, reverse proxy, Let's Encrypt, HTTPS.
5. **Thứ tự luồng:** Browser → Caddy → app; push → test/build → publish image → EC2 pull & run; workflow → job → step.
6. **Chẩn đoán lỗi:** `Permission denied (publickey)`, `curl -f` gặp 503, ứng dụng thiếu thư viện trên server.

### Những câu đã sai: cần nhớ

| Câu | Điều cần nhớ |
| --- | --- |
| 5, 38, 39 | Caddy nhận HTTPS công khai và chuyển tiếp tới app qua HTTP nội bộ. Let's Encrypt chỉ **cấp chứng chỉ** sau khi xác thực. Luồng: Browser → Caddy → app |
| 11 | `script:` trong `appleboy/ssh-action` chạy **trên EC2** (qua SSH), không chạy trên runner |
| 13 | `NOT NULL` **chấp nhận chuỗi rỗng `''`**. Chỉ cấm SQL NULL |
| 20, 22 | Image là khuôn mẫu, một image tạo được nhiều container. Container có writable layer. Layer read-only dùng chung → giảm lưu trữ trùng và giảm tải lại |
| 21 | Staging area = snapshot sẽ được ghi vào commit tiếp theo |
| 24 | `[!ab]*.txt` phân biệt hoa/thường: `A.txt` khớp. `.txt` (file ẩn) không khớp |
| 37 | CI cho chuỗi kiểm tra nhất quán + phản hồi sớm, **không tự sửa lỗi** |
| 40 | Tự vẽ đường đi khi giải: /home/lee/projects/demo → `cd ..` → `cd ./demo/..` → /home/lee/projects |

## B. Phần thực hành (tự luận)

### Hình thức nộp và chấm

- Nộp trên trang khóa học (Moodle CAAITE), **hệ thống chấm tự động** theo từng tiêu chí đạt/không đạt, tổng 10 điểm. Được sửa bài nộp và chấm lại, nhưng phải chờ lần chấm trước xong.
- Có 3 cách nộp tùy bài: **link repo GitHub** (chấm theo commit), **file bash script**, hoặc **file .zip dự án**.
- Nội dung đề có thể rơi vào bất kỳ buổi nào. Mẫu tiêu chí 5 buổi:

| Buổi | Nộp | Tiêu chí chấm tự động |
| --- | --- | --- |
| 1. Git & GitHub | Link repo | Có README.md (≥ 5 từ). Có .gitignore loại trừ .env. Lịch sử ≥ 5 commit |
| 2. User & phân quyền Linux | Bash script | Tạo user `deploy`. Tạo thư mục /srv/app thuộc user:group deploy, quyền **0750**. Tạo file trong đó chứa đúng một dòng cấu hình (MOI\_TRUONG=staging) |
| 3. API & tích hợp LLM | .zip | Có main.py. Có endpoint `POST /chat` và `GET /health`. requirements.txt có fastapi. File .env liệt kê tên biến môi trường |
| 4. PostgreSQL | .zip | `CREATE TABLE messages` có cột role, content. Hàm lưu dùng INSERT + **commit giao dịch**. Hàm đọc lịch sử dùng SELECT. Endpoint chat/history gọi đúng các hàm. .env.example khai báo DATABASE\_URL |
| 5. Docker | .zip | Container chạy, `/health` trả `{"status": "ok"}`. **Dockerfile multi-stage** (chép kết quả sang stage sau). .dockerignore có nội dung thật và loại trừ .env |

### Cách luyện

- **Viết sẵn 5 "bản mẫu" tự làm được từ trí nhớ**, mỗi bản ≤ 20 phút:
  - script bash tạo user/thư mục/quyền (`useradd`, `mkdir -p`, `chown deploy:deploy`, `chmod 750`, `echo … > file`), chạy được nhiều lần không lỗi;
  - repo có README, .gitignore và 5 commit;
  - app FastAPI có /chat, /health;
  - phần Postgres có INSERT + `conn.commit()`, SELECT;
  - Dockerfile multi-stage + .dockerignore.
- **Tự chấm theo đúng danh sách tiêu chí** ở bảng trên trước khi nộp. Bộ chấm kiểm tra tên file, tên endpoint, tên biến **chính xác từng chữ**.
- Luôn có `.env.example` / `.gitignore` / `.dockerignore` loại trừ `.env`. Tiêu chí này lặp lại ở nhiều buổi.
- Không thấy bài thực hành nào cho CI/CD, EC2, Caddy, nên phần này nhiều khả năng chỉ ra trắc nghiệm. Nếu đề thực hành có, đó sẽ là file `.github/workflows/*.yml`.

# Linux: các trang cần đọc (Linux Journey)

Bạn đã đọc xong khóa **Command Line** (19 bài: shell, pwd, cd, ls, touch, file, cat, less, history, cp, mv, mkdir, rm, find, help, man, whatis, alias, exit). Dưới đây là các khóa tiếp theo trên [Linux Journey (LabEx)](https://labex.io/linuxjourney), xếp theo mức sát với đề thi Nền tảng TTNT, kèm những thứ phải nhớ sau khi đọc.

## Bắt buộc (đọc theo thứ tự)

*Đã kiểm tra danh sách bài của từng khóa trên labex.io ngày 6/12. ✅ = học kỹ, ◻ = lướt, ✗ = bỏ.*

| # | Khóa | Bài cần học | Phải nhớ |
| --- | --- | --- | --- |
| 1 | [Text-Fu](https://labex.io/linuxjourney/courses/text-fu) (16 bài) | ✅ stdout · stdin · stderr · pipe and tee · env · cut · head · tail · sort · uniq · wc and nl · grep. ◻ tr. ✗ paste, expand/unexpand, join/split | `>`, `>>`, `<`, `2>`, `2>&1`, `\|`, `tee`, `$PATH`, `tail -f`, `grep -i/-r/-v` |
| 2 | [Permissions](https://labex.io/linuxjourney/courses/permissions) (8 bài) | ✅ File Permissions · Modifying Permissions · Ownership Permissions · Umask · The Sticky Bit. ◻ Setuid · Setgid · Process Permissions | chmod dạng chữ và số, `chown user:group`, umask 022 → file 644, sticky bit `t` |
| 3 | [User Management](https://labex.io/linuxjourney/courses/user-management) (6 bài) | ✅ cả 6 bài: Users and Groups · root · /etc/passwd · /etc/shadow · /etc/group · User Management Tools | UID 0 = root, các trường của /etc/passwd, `useradd -m -s`, `usermod -aG`, `passwd` |
| 4 | [Processes](https://labex.io/linuxjourney/courses/processes) (11 bài) | ✅ ps · Process Details · Signals · kill · Job Control. ◻ Controlling Terminal · Process Creation · Process Termination · Process States. ✗ Niceness, /proc Filesystem | PID/PPID, `ps aux`, SIGTERM (15) vs SIGKILL (9), `&`, `jobs`/`fg`/`bg`, Ctrl+Z |
| 5 | [Packages](https://labex.io/linuxjourney/courses/packages) (7 bài) | ✅ Package Repositories · tar and gzip · yum and apt. ◻ Software Distribution · Package Dependencies · rpm and dpkg. ✗ Compile Source Code | `apt update` vs `upgrade`, `apt install/remove`, `tar -czf` / `tar -xzf` |
| 6 | [Init](https://labex.io/linuxjourney/courses/init) (7 bài) | ✅ chỉ 2 bài **Systemd Overview** và **Systemd Goals**. ✗ System V, Upstart (công nghệ cũ), Power States | `systemctl start/stop/restart/status/enable` (enable ≠ start), unit file |
| 7 | [Network Sharing](https://labex.io/linuxjourney/courses/network-sharing) (5 bài) | ✅ rsync · Simple HTTP Server. ◻ File Sharing Overview. ✗ NFS, Samba | `rsync -av src/ user@host:dst/`. ⚠️ Khóa này **không có bài về `scp`**, nên tự học thêm: cú pháp giống `cp`, thêm `user@host:` |

## Nên đọc nếu còn thời gian

| Khóa | Bài cần học | Phải nhớ |
| --- | --- | --- |
| [Logging](https://labex.io/linuxjourney/courses/logging) (6 bài) | ◻ System Logging · syslog · Authentication Logging. ✗ còn lại | /var/log/syslog, /var/log/auth.log (đăng nhập SSH thất bại), `journalctl -u <service>` |
| [Troubleshooting](https://labex.io/linuxjourney/courses/troubleshooting) (5 bài) | ◻ ping · netstat. ✗ ICMP, traceroute, Packet Analysis | `ping`, `netstat -tlnp` / `ss -tlnp` để xem port nào đang mở. Phần này cũng giúp ôn MMT |
| [The Filesystem](https://labex.io/linuxjourney/courses/filesystem) (12 bài) | ◻ Filesystem Hierarchy · Disk Usage · symlinks. ✗ 9 bài về đĩa, phân vùng, mount, inode | /etc, /var, /home, /tmp, /usr/bin; `df -h`, `du -sh`; `ln -s` |
| Network Config | ✗ không cần (thuộc MMT) | — |

## Bỏ qua

Getting Started, Advanced Text-Fu (vim/emacs), Devices, Boot the System, Kernel, Process Utilization, Subnetting/Routing/DNS (thuộc MMT, không thuộc môn này) và toàn bộ nhóm Cybersecurity.

## Bonus: khóa DevOps cùng trang, khớp phần còn lại của môn

[Git](https://labex.io/linuxjourney/courses/git) · [Docker](https://labex.io/linuxjourney/courses/docker) · [Docker Compose](https://labex.io/linuxjourney/courses/docker-compose) · [Continuous Integration](https://labex.io/linuxjourney/courses/continuous-integration) · [Deployment](https://labex.io/linuxjourney/courses/deployment)

## Lịch gợi ý

Tổng cộng khoảng **55 bài cần học kỹ hoặc lướt**, trên tổng số 83 bài của 10 khóa liên quan.

- **7/12:** Text-Fu (12 bài ✅ + tr)
- **8/12:** Permissions + User Management (14 bài)
- **9/12** (thi TOEIC buổi sáng)**, chiều:** Processes (khoảng 9 bài)
- **10/12:** Packages + 2 bài Systemd + rsync/HTTP server
- **11/12:** lướt Logging, ping/netstat, Filesystem Hierarchy/Disk Usage/symlinks

Mỗi bài đọc xong phải gõ lại lệnh trên terminal thật. Kiểm tra lại bằng các câu Linux trong mục 4 (cheat sheet) của tab chính.

Bài luyện theo tình huống: Linux – tình huống luyện tập

# Git chuyên sâu: học trước, luyện sau

Mỗi phần Git đi qua 4 bước, không nhảy cóc: **(1) Hiểu mô hình** (lệnh đổi vùng nào, con trỏ nào) → **(2) Dự đoán** output/đồ thị trước khi gõ → **(3) Gõ và so** với dự đoán → **(4) Viết từ trí nhớ** ra giấy rồi chạy chấm. Bỏ bước 1 thì thuộc lệnh nhưng không trả lời được câu "what happens if…".

**Phạm vi theo slide:** Chương 1 (Fundamentals; Repository/Commit; Branches) và Chương 2 (Branching; Branch Management; Remote Branches; Rebasing). Slide **không** dạy `reset --soft/--mixed/--hard`, `revert`, `stash`; chỉ có `reset HEAD <file>` để unstage. Ba lệnh đó để cuối cùng. Ưu tiên các lệnh có trong slide mà dễ bỏ sót: `commit --amend`, `restore`, `rm --cached`, `mv`, `tag` / `tag -a`, các option của `log`, tracking branch (`checkout --track`, `branch -u`, `branch -vv`), `rebase --onto`.

## Bước 1 – Học kiến thức trước khi luyện (\~20 phút mỗi phần slide)

1. **Đọc lướt** một lượt, không ghi chép, chỉ để biết phần này nói về gì.
2. **Đọc lần 2, mỗi slide trả lời 3 câu:** lệnh này thay đổi vùng nào (working tree, staging area, Git directory, remote)? Con trỏ nào di chuyển (HEAD, nhánh, `origin/<nhánh>`)? Có làm mất dữ liệu không?
3. **Vẽ tay đồ thị commit** cho mọi ví dụ có hình trong slide: vòng tròn là commit, mũi tên chỉ về commit cha, nhãn nhánh và HEAD là con trỏ. Đây là cách giải dạng câu "what happens if we run `git checkout master`?".
4. **Tóm tắt bằng 1 câu tiếng Anh**, giữ nguyên thuật ngữ slide (snapshot, staging area / index, remote-tracking branch, upstream, fast-forward, three-way merge, common ancestor). Đưa vào flashcard: mặt trước là thuật ngữ hoặc lệnh, mặt sau là định nghĩa + 1 ví dụ.
5. **Giảng lại 2 phút** (cách Feynman): nói to cho một người chưa biết Git. Chỗ nào ấp úng thì đọc lại đúng slide đó.
6. Chỉ sang lab khi làm xong 1–5.

*Diagram: Lệnh Git chuyển snapshot giữa 4 nơi (3 vùng của Git + remote · mỗi mũi tên là một lệnh trong slide)*

Mũi tên phía trên đưa dữ liệu sang phải (lưu lại, chia sẻ). Mũi tên phía dưới kéo dữ liệu về trái (hoàn tác, cập nhật). Trước mỗi lệnh trong lab, chỉ ra nó đi theo mũi tên nào trên hình.

## Bản đồ kiến thức theo slide

Học theo thứ tự từ trên xuống. Xong mỗi dòng khi trả lời được cột "Tự hỏi" mà không nhìn slide.

| Phần slide | Phải hiểu | Lệnh phải viết | Tự hỏi |
| --- | --- | --- | --- |
| 1.1 Fundamentals | Local VCS / CVCS / DVCS và ưu nhược; Git lưu snapshot chứ không lưu diff; gần như mọi thao tác là local; SHA-1 = 40 ký tự hex; 3 trạng thái modified / staged / committed; 3 vùng working tree / staging area (index) / Git directory | `git config --global user.name "..."`, `user.email`; 3 cấp system / global (`~/.gitconfig`) / local (`.git/config`), local đè global đè system | Server CVCS hỏng thì sao, Git thì sao? File đã sửa nhưng chưa add ở trạng thái nào? |
| 1.2a Repository & commit | `init` tạo `.git`, chưa track gì; `clone` chép toàn bộ lịch sử và đặt remote `origin`; tracked vs untracked | `init`, `clone`, `status`, `status -s`, `add`, `.gitignore`, `diff`, `diff --staged`, `commit`, `commit -m`, `commit -a`, `rm`, `rm --cached`, `mv` | `commit -a` có đưa file untracked vào không? `diff` không tham số so sánh vùng nào với vùng nào? |
| 1.2b Undo & lịch sử | `--amend` thay commit cuối bằng commit mới; unstage giữ nguyên thay đổi trong working tree; `restore` làm mất viễn viễn thay đổi chưa commit | `commit --amend`, `reset HEAD <file>`, `restore <file>`, `log -p`, `--stat`, `--oneline`, `--graph`, `--author`, `--since`, `--until`, `--pretty=format:` | Lệnh undo nào không lấy lại được? |
| 1.2c Remote & tag | `fetch` tải về nhưng không tự merge; `push` bị từ chối khi remote có commit mình chưa có; tag không di chuyển và không được push mặc định; lightweight vs annotated | `remote`, `remote -v`, `remote add`, `fetch`, `push <remote> <branch>`, `remote show`, `remote rename`, `remote remove`, `tag`, `tag -a v1.0 -m "..."`, `push origin v1.0` | Annotated tag lưu thêm gì? Vì sao push bị reject? |
| 1.3 Branches | Commit object gồm tree, tác giả, message, con trỏ tới cha; 0 / 1 / nhiều cha; commit đầu với 3 file = 3 blob + 1 tree + 1 commit; nhánh = con trỏ di động; HEAD trỏ nhánh hiện tại | `branch <name>`, `checkout <name>`, `log --oneline --decorate` | `git branch testing` có chuyển sang testing không? Commit trên testing rồi checkout master thì working tree ra sao? |
| 2.1 Branching & merge | Luồng hotfix; fast-forward vs three-way merge (2 đầu nhánh + tổ tiên chung → merge commit 2 cha); conflict | `switch`, `switch -c`, `switch -`, `checkout -b`, `merge` | Khi nào merge là fast-forward? |
| 2.2 Branch management | Dấu `*` = nhánh hiện tại; `--merged` tính theo nhánh hiện tại; đổi tên nhánh mặc định có thể làm hỏng CI/CD | `branch`, `branch -v`, `--merged`, `--no-merged`, `-d`, `-D`, `branch --move a b`, `push --set-upstream origin b`, `push origin --delete a` | Vì sao `-d` bị chặn? Đổi tên master → main cần mấy lệnh? |
| 2.3 Remote branches | `origin/master` chỉ di chuyển khi có thao tác mạng; `origin` không có gì đặc biệt; `pull` = `fetch` + `merge`; tracking branch và upstream; ahead / behind | `ls-remote`, `remote show`, `fetch origin`, `push origin serverfix`, `checkout -b serverfix origin/serverfix`, `checkout --track origin/serverfix`, `checkout -b sf origin/serverfix`, `branch -u origin/serverfix`, `branch -vv`, `pull`, `push origin --delete serverfix` | Người khác push thì `origin/master` của mình có tự đổi không? |
| 2.4 Rebasing | Rebase lấy các patch của nhánh này phát lại lên đầu nhánh kia → lịch sử tuyến tính → fast-forward; `--onto`; không rebase những gì đã push công khai | `rebase master`, `rebase master server`, `rebase --onto master server client`, rồi `checkout master && merge client` | `rebase --onto master server client` lấy những commit nào? Vì sao không rebase commit đã push? |

## Bước 2–3 – Lab: dự đoán rồi gõ

Tại mỗi dòng có `# Dự đoán`, dừng lại và viết câu trả lời ra giấy rồi mới chạy. Chỗ nào đoán sai thì ghi vào Sổ lỗi. Trước khi bắt đầu, chạy `git config --global init.defaultBranch master` để tên nhánh khớp với slide.

### Lab 1 – Ba trạng thái và ba vùng (slide 1.1–1.2a, \~25 phút)

```bash
mkdir lab1 && cd lab1 && git init
git config user.name "Khanh Lab"            # cấp local, chỉ repo này
git config --list --show-origin | grep user  # thấy cả global lẫn local
echo 'My Project' > README
git status        # Dự đoán: README nằm ở mục nào?
git add README
git status -s     # Dự đoán: 2 cột cờ hiện gì?
echo 'line 2' >> README
git status        # Dự đoán: README xuất hiện ở mấy mục?
git diff          # Dự đoán: thấy dòng nào?
git diff --staged # Dự đoán: thấy dòng nào?
git commit -m "Add README"
git status        # Dự đoán: 'line 2' đã vào commit chưa?
printf '*.log\n.env\n' > .gitignore
touch app.log .env new.txt
git status -s     # Dự đoán: file nào không hiện?
git commit -a -m "Update README"   # Dự đoán: new.txt có vào commit không?
git add new.txt .gitignore && git commit -m "Add new.txt"
git rm --cached new.txt   # Dự đoán: file còn trên đĩa không?
git mv README README.md
git status
```

### Lab 2 – Hoàn tác, lịch sử, tag (slide 1.2b–1.2c, \~20 phút)

Làm tiếp trong `lab1`.

```bash
git commit -m "Removee new.txt, renam README"     # cố ý gõ sai
git commit --amend -m "Remove new.txt, rename README"
git log --oneline   # Dự đoán: commit gõ sai còn trong lịch sử không?
echo 'oops' >> README.md && git add README.md
git reset HEAD README.md   # Dự đoán: 'oops' còn trong file không?
git restore README.md      # Dự đoán: 'oops' còn không? Lấy lại được không?
git log -p -1
git log --stat
git log --author="Khanh" --since="2 days ago"
git log --pretty=format:"%h - %an, %ar : %s"
git tag v0.1                         # lightweight
git tag -a v1.0 -m "First release"   # annotated
git show v0.1 && git show v1.0       # so sánh: cái nào có Tagger, ngày, message?
git tag
```

### Lab 3 – Nhánh, merge, conflict (slide 1.3 và 2.1, \~30 phút)

**3a. Dựng lại ví dụ `testing` trong slide.** Vẽ tay đồ thị trước lệnh cuối.

```bash
mkdir lab3 && cd lab3 && git init
echo v1 > test.rb && git add . && git commit -m "Initial commit"
git branch testing
git log --oneline --decorate   # Dự đoán: HEAD trỏ đâu? Đã sang testing chưa?
git checkout testing
echo change >> test.rb && git commit -a -m "Make a change"
git checkout master            # Dự đoán: test.rb giờ có dòng 'change' không?
echo other > other.rb && git add . && git commit -m "Make other changes"
git log --oneline --decorate --graph --all
```

**3b. Luồng hotfix**, fast-forward và three-way merge.

```bash
git switch -c iss53
echo footer >> index.html && git add . && git commit -m "Add footer [iss53]"
git switch master
git switch -c hotfix
echo fix > fix.txt && git add . && git commit -m "Fix urgent bug"
git switch master
git merge hotfix     # Dự đoán: "Fast-forward" hay tạo merge commit?
git branch -d hotfix
git switch iss53
echo more >> index.html && git commit -a -m "Finish footer [iss53]"
git switch master
git merge iss53      # Dự đoán: kiểu merge nào? Commit mới có mấy cha? (Git mở editor: lưu rồi thoát)
git log --oneline --graph --all
```

**3c. Conflict có chủ đích.**

```bash
git switch -c a && echo "title = A" > config.txt && git add . && git commit -m A
git switch master && echo "title = B" > config.txt && git add . && git commit -m B
git merge a          # CONFLICT
git status           # Dự đoán: config.txt nằm ở mục nào?
# Mở config.txt, xoá 3 dòng marker <<<<<<< ======= >>>>>>>, giữ nội dung muốn giữ
git add config.txt && git commit -m "Merge a"
```

### Lab 4 – Quản lý nhánh (slide 2.2, \~15 phút)

Làm tiếp trong `lab3`.

```bash
git branch            # Dự đoán: dấu * ở nhánh nào?
git branch -v
git branch --merged   # Dự đoán: iss53 và testing nằm ở danh sách nào?
git branch --no-merged
git branch -d testing # Dự đoán: thành công hay bị chặn? Đọc kỹ thông báo
git branch -D testing
git branch -d iss53
git branch --move a feature-a
git branch -v
```

### Lab 5 – Remote và tracking branch, không cần GitHub (slide 1.2c và 2.3, \~30 phút)

Một repo bare đóng vai GitHub, hai clone đóng vai hai bạn Alice và Bob.

**5a. Fetch, pull, push bị từ chối.**

```bash
git config --global pull.rebase false   # pull = fetch + merge như slide
mkdir ~/gitremote && cd ~/gitremote
git init --bare server.git
git clone server.git alice && cd alice
echo hi > a.txt && git add . && git commit -m "Alice 1"
git remote -v                  # Dự đoán: tên remote? mấy dòng?
git push origin master
cd .. && git clone server.git bob
cd alice && echo 2 >> a.txt && git commit -a -m "Alice 2" && git push origin master
cd ../bob
git log --oneline --all        # Dự đoán: có 'Alice 2' chưa?
git fetch origin
git log --oneline --all        # Dự đoán: origin/master và master ở đâu?
git branch -vv                 # Dự đoán: ahead hay behind, bao nhiêu?
git merge origin/master        # = bước thứ 2 của git pull
echo bob > b.txt && git add . && git commit -m "Bob 1"
cd ../alice && echo 3 >> a.txt && git commit -a -m "Alice 3" && git push origin master
cd ../bob && git push origin master   # Dự đoán: vì sao bị reject?
git pull                       # fetch + merge (mở editor: lưu rồi thoát)
git push origin master
```

**5b. Nhánh remote, tracking, upstream.**

```bash
cd ../alice
git switch -c serverfix && echo fix > s.txt && git add . && git commit -m "serverfix"
git push origin serverfix
cd ../bob && git fetch origin
git branch -a                          # Dự đoán: đã có nhánh local serverfix chưa?
git checkout -b sf origin/serverfix    # tên local khác tên remote
git branch -vv                         # sf [origin/serverfix]
git branch -u origin/master            # đổi upstream, xem lại -vv
git branch -u origin/serverfix         # đổi lại
git switch master && git checkout --track origin/serverfix   # cách viết tắt
git ls-remote origin
git remote show origin
git push origin --delete serverfix
git remote show origin                 # Dự đoán: mục "Remote branch" còn serverfix không?
```

**5c. Tag và đổi tên nhánh mặc định master → main.**

```bash
cd ../alice && git switch master && git pull   # lấy merge commit của Bob về
git tag -a v1.0 -m "Release 1.0"
git push origin master        # Dự đoán: tag v1.0 có lên remote không?
git ls-remote --tags origin
git push origin v1.0
git branch --move master main
git push --set-upstream origin main
git -C ../server.git symbolic-ref HEAD refs/heads/main   # repo bare: đặt main làm mặc định (thay cho bước trên web GitHub)
git push origin --delete master
git remote rename origin hub && git remote -v
```

### Lab 6 – Rebase và --onto (slide 2.4, \~25 phút)

**6a. Rebase cơ bản rồi fast-forward.**

```bash
mkdir lab6 && cd lab6 && git init
echo 1 > f && git add . && git commit -m C1
git switch -c experiment && echo e > e.txt && git add . && git commit -m C4
git switch master && echo m > m.txt && git add . && git commit -m C3
git log --oneline --graph --all     # vẽ tay: 2 nhánh rẽ từ C1
git switch experiment
git log --oneline -1                # ghi lại hash của C4
git rebase master                   # Dự đoán: C4 còn hash cũ không?
git switch master && git merge experiment   # Dự đoán: kiểu merge nào?
git log --oneline --graph --all     # tuyến tính
```

**6b. Ví dụ `client` / `server` trong slide.**

```bash
git switch -c server && echo s1 > s1 && git add . && git commit -m C5
git switch -c client && echo c1 > c1 && git add . && git commit -m C8
git switch server && echo s2 > s2 && git add . && git commit -m C6
git log --oneline --graph --all
git rebase --onto master server client   # Dự đoán: client sau đó có file s1 không?
git switch master && git merge client
git rebase master server                 # tự checkout server rồi phát lại lên master
git switch master && git merge server
git branch -d client server
git log --oneline --graph --all
```

**Ngoài slide, ưu tiên thấp** (chỉ làm khi đã xong cả 6 lab): `git reset --soft/--mixed/--hard HEAD~1`, `git revert <hash>`, `git stash` / `git stash pop`.

## Bước 4 – Đề tự kiểm tra (làm trên giấy, không nhìn tài liệu)

Làm sau khi xong Lab 6 và làm lại vào sáng 16/12. Đạt khi đúng ≥ 9/10 câu code và ≥ 11/12 câu trắc nghiệm. Phần code: sau khi viết xong thì chạy trong một repo thử để chấm.

### A. Viết code (3 phút/câu)

1. Create a repository, set your name for **this repository only**, and make the first commit containing `README`.
2. `secret.env` was committed by mistake. Stop tracking it but keep it on disk, and make Git ignore it from now on.
3. You forgot to include `utils.py` in the last commit. Fix it **without** creating a new commit.
4. Create the branch `hotfix` and switch to it in one command (2 ways).
5. Rename the local branch `dev` to `develop`, publish the new name, and remove the old name from the remote.
6. A colleague pushed `serverfix`. Create a local branch `sf` that tracks it.
7. Create an annotated tag `v2.0` with a message and share it with the remote.
8. Show the last 5 commits, one line each, with the branch graph.
9. `client` branched off `server`. Replay only `client`'s commits onto `master`.
10. Show commits by "Quan" from the last 2 weeks.

### B. Trắc nghiệm tiếng Anh

1. A file that has been changed but not yet added to the staging area is: A. Committed · B. Staged · C. Modified · D. Untracked
2. Git stores data as: A. a list of file-based changes · B. a series of snapshots · C. patch sets, like RCS · D. one diff per commit
3. **Select all that apply.** Advantages of a DVCS: A. every clone is a full backup · B. a server failure does not destroy the history · C. every commit needs network access · D. you can work with several remotes at once
4. Right after `git branch testing` (while on `master`), HEAD points to: A. `testing` · B. `master` · C. nothing (detached) · D. a new commit
5. A merge commit has: A. zero parents · B. exactly one parent · C. more than one parent
6. `git fetch origin`: A. downloads and merges · B. downloads and moves `origin/*`, without merging · C. uploads local commits · D. deletes stale branches
7. Which configuration level overrides the others? A. system · B. global · C. local
8. True or false: `git push origin master` also pushes your tags.
9. `git branch -d testing` fails with "not fully merged". Which command deletes it anyway? A. `git branch -m testing` · B. `git branch -D testing` · C. `git push --delete testing` · D. `git restore testing`
10. The safe rule for rebasing: A. always rebase before every merge · B. never rebase commits already pushed publicly · C. only rebase `master` · D. rebase only after pushing
11. `git commit -a`: A. stages every file, including untracked ones · B. automatically stages tracked, modified files · C. amends the last commit · D. commits on all branches
12. `git diff` with no arguments shows: A. staged changes · B. changes not yet staged · C. the last commit · D. differences with the remote

### Đáp án

**A.** (1) `git init` → `git config user.name "Khanh"` → `git add README` → `git commit -m "Initial commit"` · (2) `git rm --cached secret.env` → `echo secret.env >> .gitignore` → `git add .gitignore` → `git commit -m "Stop tracking secret.env"` · (3) `git add utils.py` → `git commit --amend` · (4) `git switch -c hotfix` hoặc `git checkout -b hotfix` · (5) `git branch --move dev develop` → `git push --set-upstream origin develop` → `git push origin --delete dev` · (6) `git fetch origin` → `git checkout -b sf origin/serverfix` · (7) `git tag -a v2.0 -m "Release 2.0"` → `git push origin v2.0` · (8) `git log --oneline --graph -5` · (9) `git rebase --onto master server client` · (10) `git log --author="Quan" --since="2 weeks ago"`

**B.** 1-C · 2-B · 3-A, B, D · 4-B · 5-C · 6-B · 7-C · 8-False · 9-B · 10-B · 11-B · 12-B

## Bẫy hay gặp trong đề

| Hay nhầm | Thực tế |
| --- | --- |
| `git commit -a` add mọi file | Chỉ stage file đã tracked và đã sửa; file untracked vẫn phải `git add` |
| `git branch x` chuyển sang x | Chỉ tạo con trỏ; chuyển nhánh cần `checkout` / `switch`, hoặc gộp bằng `switch -c` / `checkout -b` |
| `fetch` cập nhật nhánh đang làm | `fetch` chỉ di chuyển `origin/*`; `pull` = `fetch` + `merge` |
| `origin/master` tự cập nhật khi người khác push | Chỉ di chuyển khi mình fetch / pull / push |
| `origin` và `master` là tên đặc biệt | Chỉ là tên mặc định do `clone` và `init` đặt |
| Tag đi theo `git push` | Phải push riêng: `git push origin <tag>` |
| `reset HEAD <file>` xóa thay đổi | Chỉ unstage; `restore <file>` mới bỏ thay đổi trong working tree, và không lấy lại được |
| `git rm` và `git rm --cached` giống nhau | `rm` xoá cả trên đĩa; `--cached` chỉ thôi track, file còn |
| `--amend` thêm commit mới | Thay commit cuối bằng commit mới (hash đổi), lịch sử không dài thêm |
| `--merged` liệt kê theo `master` | Tính theo nhánh đang checkout |
| Merge luôn tạo merge commit | Fast-forward khi nhánh đích là tổ tiên trực tiếp; three-way khi hai nhánh đã rẽ nhánh |
| Rebase giữ nguyên commit | Phát lại patch thành commit mới (hash mới); vì vậy không rebase thứ đã push công khai |
| Cấp config global thắng | Local đè global đè system |

# Linux – tình huống luyện tập

**Cách làm:** mở terminal Ubuntu thật (máy, WSL hoặc `docker run -it --rm ubuntu bash`). Đọc tình huống, tự gõ lệnh, rồi dùng dòng **Kiểm tra** để tự chấm. Chỉ mở phần **Đáp án** ở cuối tab sau khi đã tự làm. Các phần A–C bám theo bài thực hành Buổi 2 và kiểu câu trắc nghiệm giữa kỳ. Phần D là bài tổng hợp tính giờ.

## A. Điều hướng, file, wildcard (kiểu câu 16, 24, 26, 40)

**A1.** Bạn đang ở `/home/<bạn>`. Tạo cấu trúc `lab/src/app` và `lab/docs` chỉ bằng **một** lệnh. Sau đó vào `lab/src/app`, dùng **đường dẫn tương đối** để sang `lab/docs`. *Kiểm tra:* `pwd` in ra `.../lab/docs`.

**A2.** Không chạy máy, hãy đoán trước kết quả rồi mới gõ để đối chiếu:

```
cd /tmp && mkdir x y && mv x y && ls y
```

*Kiểm tra:* đoán đúng nội dung của `y`.

**A3.** Trong `lab/docs`, tạo các file: `Data1 Data12 Data123 DataABC Data1234 .hidden.txt a.txt b.txt A.txt notes.txt c.csv`. Viết pattern để liệt kê:

- (a) các file `Data` + đúng 3 ký tự;
- (b) các file .txt không bắt đầu bằng a hoặc b;
- (c) mọi file .txt, kể cả file ẩn.

*Kiểm tra:* (a) ra 2 file, (b) ra 2 file, (c) ra 5 file.

**A4.** Đang ở `/home/lee/projects/demo` (tự tạo đường dẫn này dưới `/tmp`). Chạy `cd ../demo/../..` rồi `pwd`. Đoán trước kết quả.

**A5.** Copy cả thư mục `lab/src` sang `lab/backup` (gồm thư mục con). Sau đó xóa `lab/backup` mà không bị hỏi xác nhận. *Kiểm tra:* `ls lab` không còn `backup`.

## A+. Command Line qua tình huống thực tế

Mỗi tình huống là một việc bạn sẽ thật sự gặp khi làm dự án hay quản lý server. Hãy làm từng bước và **quan sát điều gì xảy ra**, đừng chỉ gõ cho ra kết quả. Chuẩn bị: `git clone https://github.com/tiangolo/fastapi.git /tmp/fastapi` (hoặc bất kỳ repo nào của bạn) để có một dự án thật mà khám phá.

**CL1. Ngày đầu nhận một dự án lạ.** Không dùng giao diện đồ họa, hãy tìm hiểu repo vừa clone: thư mục gốc có gì (kể cả file ẩn như `.github`, `.gitignore`), file nào lớn nhất, file nào mới sửa gần nhất, cấu trúc cây thư mục ra sao. Đọc README bằng cách cuộn được và tìm được chữ "install". *Tự hỏi:* vì sao `ls` mặc định không hiện `.github`? Dự án đã có CI chưa?

**CL2. Nhảy qua lại giữa hai nơi làm việc.** Bạn đang sửa code trong `/tmp/fastapi/docs_src/first_steps` và cần xem log ở `/var/log`, rồi quay lại. Làm sao đi về mà không phải gõ lại đường dẫn dài? Thử cả đường dẫn tuyệt đối và tương đối để cảm nhận khi nào dùng cái nào.

**CL3. File tải về không mở được.** Một bạn gửi `dataset.csv` nhưng pandas báo lỗi. Mô phỏng: tạo một file zip rồi đổi tên thành `dataset.csv`. Dùng lệnh nào để biết file **thật sự** là gì? Làm tương tự với `/bin/ls`, một ảnh, một script `.sh`. *Bài học:* đuôi file trên Linux chỉ là quy ước.

**CL4. Dựng khung dự án mới trong 1 phút.** Tạo dự án `chatbot` có cấu trúc `app/routers`, `app/models`, `tests`, `.github/workflows` và các file rỗng `app/main.py`, `requirements.txt`, `.env`, `.gitignore`, `README.md`. Dùng càng ít lệnh càng tốt (gợi ý: `mkdir -p` và brace expansion `{a,b}`). *Kiểm tra:* `find chatbot` ra đúng cây bạn mong muốn.

**CL5. Sao lưu trước khi sửa cấu hình.** Trước khi sửa `.env` (hoặc một file cấu hình trong `/etc`), hãy tạo bản sao có ngày trong tên (`.env.bak-2026-12-05`) và giữ nguyên quyền, thời gian gốc. Sau đó giả vờ sửa hỏng file và khôi phục lại từ bản sao. *Tự hỏi:* nếu sao chép ghi đè nhầm lên một bản sao cũ thì sao? Làm sao để `cp`/`mv` hỏi trước hoặc từ chối ghi đè?

**CL6. Dọn ổ đĩa vì đầy log và cache.** Tạo thử vài thư mục `__pycache__`, file `*.log` và file rỗng rải rác trong `chatbot`. Nhiệm vụ: liệt kê trước tất cả những gì sẽ xóa, **xác nhận đúng rồi mới xóa**. Sau đó tìm các file lớn hơn 10MB trong home của bạn. *Bài học:* luôn chạy `find …` không có `-delete` trước. `rm -rf` không có thùng rác.

**CL7. Không nhớ file cấu hình nằm đâu.** Bạn cần sửa cấu hình SSH server nhưng không nhớ tên file. Tìm trong `/etc` mọi file có tên chứa `ssh`, chỉ lấy file thường, bỏ qua lỗi quyền. Tương tự: vừa cài một gói xong, tìm những file trong `/etc` vừa thay đổi trong 30 phút gần đây.

**CL8. Quên cú pháp, không có mạng.** Server không có internet. Bạn cần biết: `tar` giải nén `.tar.gz` dùng cờ gì; `cd` là lệnh gì (vì sao `man cd` không có); có lệnh nào liên quan đến "compress". Chỉ dùng `man`, `help`, `whatis`, `type`, `man -k`.

**CL9. Lấy lại lệnh dài đã gõ hôm qua.** Hôm qua bạn gõ một lệnh `docker run` rất dài (giả lập bằng một lệnh `echo` dài). Hôm nay tìm và chạy lại nó **không gõ lại**: theo số thứ tự, theo tiền tố, và bằng tìm kiếm tương tác. *Tự hỏi:* history lưu ở file nào? Vì sao không nên gõ mật khẩu trực tiếp vào lệnh?

**CL10. Gõ ít hơn mỗi ngày.** Bạn gõ `cd ~/projects/chatbot && source .venv/bin/activate` 20 lần/ngày. Tạo alias `cb` làm việc đó và alias `ll` = `ls -lah`. Mở terminal mới → alias mất. Sửa sao cho alias tồn tại vĩnh viễn.

**CL11. Di chuyển và đổi tên hàng loạt an toàn.** Gom mọi file `*.csv` trong thư mục hiện tại vào `data/raw/` (thư mục chưa tồn tại). Đổi tên `data/raw` thành `data/2026-12`. Quan sát: khi đích là thư mục đã có sẵn thì `mv` làm gì khác với khi đích chưa tồn tại?

**CL12. Đọc log lớn mà không treo máy.** Mở `/var/log/syslog` (hoặc tạo file 1 triệu dòng bằng `seq 1000000 > big.txt`). So sánh `cat` và `less`. Trong `less`: nhảy tới cuối, tìm ngược chữ "error", bật theo dõi dữ liệu mới giống `tail -f`.

## B. Pipe, chuyển hướng, tìm kiếm (Text-Fu)

**B1.** Ghi dòng `MOI_TRUONG=staging` vào `app.env`. Thêm (không ghi đè) dòng `PORT=8000`. Ghi đè toàn bộ file chỉ còn `DEBUG=false`. *Kiểm tra:* `cat app.env` sau mỗi bước.

**B2.** Chạy `ls /khongtontai /tmp`. Gửi **lỗi** vào `err.log` và **kết quả** vào `out.log`. Sau đó gộp cả hai vào `all.log`. *Kiểm tra:* `err.log` chỉ có dòng báo lỗi.

**B3.** Từ `/etc/passwd`, đếm số user có shell là `/bin/bash`, chỉ in tên user, sắp xếp theo alphabet. *Kiểm tra:* dùng ít nhất `grep`, `cut`, `sort`, `wc -l`.

**B4.** Tìm mọi file `.conf` trong `/etc` có kích thước **> 5KB**, bỏ qua lỗi Permission denied.

**B5.** Theo dõi một file log đang ghi liên tục: một terminal chạy `while true; do date >> t.log; sleep 1; done`, terminal kia xem 5 dòng cuối và cập nhật trực tiếp.

## C. User, nhóm, quyền (giống bài thực hành Buổi 2, dùng `sudo`)

**C1.** Tạo user `deploy` có home và shell bash. Tạo nhóm `webteam`, thêm `deploy` vào nhóm này mà không làm mất các nhóm cũ. *Kiểm tra:* `id deploy` có `webteam`.

**C2.** Tạo `/srv/app` thuộc `deploy:deploy`, quyền **0750**. *Kiểm tra:* `stat -c '%U:%G %a' /srv/app` → `deploy:deploy 750`.

**C3.** Tạo `/srv/app/trien-khai.txt` chứa đúng dòng `MOI_TRUONG=staging`, chủ sở hữu là `deploy`, quyền `640`. *Kiểm tra:* `sudo -u deploy cat /srv/app/trien-khai.txt` đọc được, user thường thì bị từ chối.

**C4.** Không chạy máy, đọc quyền: `-rwxr-x---` = số mấy? `chmod 754` cho ra chuỗi gì? `chmod u+x,g-w,o= file` thay đổi những gì?

**C5.** Bạn có file `key.pem` quyền `644`. `ssh -i key.pem ubuntu@host` báo *UNPROTECTED PRIVATE KEY FILE*. Sửa quyền cho đúng.

**C6.** Tạo thư mục `/tmp/shared` để mọi user ghi được, nhưng **chỉ chủ file được xóa file của mình** (sticky bit). *Kiểm tra:* `ls -ld` có chữ `t` ở cuối.

**C7.** Gộp C1–C3 thành **script bash** `setup.sh` chạy được nhiều lần mà không lỗi (idempotent), giống cách nộp bài Buổi 2. *Kiểm tra:* chạy `sudo bash setup.sh` 2 lần liên tiếp đều thành công.

## D. Tiến trình, gói, dịch vụ, mạng

**D1.** Chạy `sleep 1000` ở nền. Liệt kê job, đưa nó lên foreground, tạm dừng bằng Ctrl+Z, cho chạy tiếp ở nền, rồi kết thúc bằng PID.

**D2.** Chạy `python3 -m http.server 8000` ở nền. Tìm tiến trình đang nghe port 8000, gọi thử bằng `curl -I`, rồi dừng nó bằng SIGTERM. Khi nào thì phải dùng `-9`?

**D3.** Cập nhật danh sách gói, cài `tree` và `curl`, rồi gỡ `tree`. Giải thích vì sao `apt update` khác `apt upgrade`.

**D4.** (Trên máy có systemd) Kiểm tra trạng thái dịch vụ `ssh` (hoặc `cron`). Cho nó tự chạy khi khởi động. Xem 20 dòng log gần nhất của nó.

**D5.** Copy thư mục `lab` sang máy khác qua SSH: dùng `scp -r` một lần, sau đó dùng `rsync` để chỉ đồng bộ phần thay đổi. Nếu không có máy thứ hai, dùng `localhost`.

## E. Bài tổng hợp (tính giờ ≤ 20 phút)

Trên máy trắng:

1. Tạo user `deploy`, thư mục `/srv/chatbot` (deploy:deploy, 750).
2. Tạo `/srv/chatbot/.env` chứa `DATABASE_URL=postgresql://chatuser:secret@localhost:5432/chatdb`, quyền 600.
3. Ghi log khởi tạo (ngày giờ + "setup ok") vào `/srv/chatbot/setup.log`, append mỗi lần chạy.
4. Liệt kê mọi file trong `/srv/chatbot` kèm quyền.
5. Gói tất cả vào `setup.sh`, chạy 2 lần không lỗi.

## Đáp án tham khảo (tự làm xong mới xem)

- **A1** `mkdir -p lab/src/app lab/docs` · `cd lab/src/app` · `cd ../../docs`
- **A2** `y` chứa thư mục `x` (mv vào thư mục có sẵn = chuyển vào trong).
- **A3** (a) `ls Data???` → Data123, DataABC · (b) `ls [!ab]*.txt` → A.txt, notes.txt · (c) `ls *.txt .*.txt`
- **A4** `/home/lee`
- **A5** `cp -r lab/src lab/backup` · `rm -rf lab/backup`
- **B1** `echo 'MOI_TRUONG=staging' > app.env` · `echo 'PORT=8000' >> app.env` · `echo 'DEBUG=false' > app.env`
- **B2** `ls /khongtontai /tmp > out.log 2> err.log` · `ls /khongtontai /tmp > all.log 2>&1`
- **B3** `grep '/bin/bash$' /etc/passwd | cut -d: -f1 | sort` (thêm `| wc -l` để đếm)
- **B4** `find /etc -name '*.conf' -size +5k 2>/dev/null`
- **B5** `tail -f -n 5 t.log`
- **C1** `sudo useradd -m -s /bin/bash deploy` · `sudo groupadd webteam` · `sudo usermod -aG webteam deploy`
- **C2** `sudo mkdir -p /srv/app && sudo chown deploy:deploy /srv/app && sudo chmod 750 /srv/app`
- **C3** `echo 'MOI_TRUONG=staging' | sudo tee /srv/app/trien-khai.txt` · `sudo chown deploy:deploy …` · `sudo chmod 640 …`
- **C4** 750 · `-rwxr-xr--` · thêm x cho user, bỏ w của group, xóa hết quyền của other
- **C5** `chmod 400 key.pem`
- **C6** `sudo mkdir /tmp/shared && sudo chmod 1777 /tmp/shared`
- **C7** dùng `id deploy &>/dev/null || sudo useradd …`, `mkdir -p`, và `tee` (ghi đè) thay cho `>>`
- **D1** `sleep 1000 &` · `jobs` · `fg %1` · Ctrl+Z · `bg %1` · `kill <PID>` (lấy PID bằng `pgrep sleep` hoặc `ps aux | grep sleep`)
- **D2** `ss -ltnp | grep 8000` · `curl -I localhost:8000` · `kill <PID>`; chỉ dùng `kill -9` khi SIGTERM không dừng được tiến trình
- **D3** `sudo apt update && sudo apt install -y tree curl` · `sudo apt remove tree`; `update` chỉ làm mới danh sách gói, `upgrade` mới nâng cấp gói đã cài
- **D4** `systemctl status ssh` · `sudo systemctl enable ssh` · `journalctl -u ssh -n 20`
- **D5** `scp -r lab user@host:~/` · `rsync -av lab/ user@host:~/lab/`

**Đáp án A+ (Command Line)**

- **CL1** `cd /tmp/fastapi` · `ls -la` (file bắt đầu bằng `.` bị ẩn) · `ls -lhS` (lớn nhất trước) · `ls -lt` (mới nhất trước) · `ls -R | less` hoặc `find . -maxdepth 2 -type d` · `less README.md` rồi `/install`. Có thư mục `.github/workflows` nghĩa là dự án đã có CI.
- **CL2** `cd /var/log` → `cd -` (quay lại thư mục trước). Tuyệt đối: bắt đầu bằng `/`, đúng ở mọi nơi. Tương đối: tính từ `pwd`, ngắn khi ở gần.
- **CL3** `zip x.zip README.md && mv x.zip dataset.csv && file dataset.csv` → *Zip archive*. `file` đọc nội dung (magic bytes), không đọc đuôi.
- **CL4** `mkdir -p chatbot/{app/{routers,models},tests,.github/workflows}` · `cd chatbot && touch app/main.py requirements.txt .env .gitignore README.md`
- **CL5** `cp -a .env .env.bak-$(date +%F)` (giữ quyền và thời gian) · khôi phục: `cp .env.bak-… .env` · `cp -i` / `mv -i` hỏi trước, `cp -n` không ghi đè.
- **CL6** xem trước: `find chatbot -name __pycache__ -type d` · `find chatbot -name '*.log'` · `find chatbot -type f -empty`; xóa: thêm `-exec rm -r {} +` hoặc `-delete`; file lớn: `find ~ -type f -size +10M 2>/dev/null`
- **CL7** `find /etc -type f -name '*ssh*' 2>/dev/null` (file cần sửa: `/etc/ssh/sshd_config`) · `sudo find /etc -type f -mmin -30`
- **CL8** `man tar` (gõ `/gz` để tìm → `-xzf`) · `type cd` → *shell builtin*, nên dùng `help cd` · `man -k compress` (= `apropos`) · `whatis tar`
- **CL9** `history | grep docker` → `!N` · `!echo` (chạy lại lệnh gần nhất bắt đầu bằng echo) · Ctrl+R gõ từ khóa, Enter. History lưu ở `~/.bash_history`, nên gõ mật khẩu vào lệnh là để lộ.
- **CL10** `alias cb='cd ~/projects/chatbot && source .venv/bin/activate'` · `alias ll='ls -lah'` · thêm 2 dòng này vào `~/.bashrc` → `source ~/.bashrc`
- **CL11** `mkdir -p data/raw && mv *.csv data/raw/` · `mv data/raw data/2026-12`. Nếu đích đã là thư mục có sẵn thì `mv` chuyển **vào trong** nó (thành `data/2026-12/raw`). Nếu đích chưa tồn tại thì `mv` **đổi tên**.
- **CL12** `cat` đổ hết ra màn hình, `less` đọc dần nên không treo. Trong less: `G` (tới cuối) · `?error` (tìm ngược) · `n` (kết quả kế tiếp) · `F` (theo dõi như `tail -f`, Ctrl+C để dừng) · `q` (thoát)

# Luyện tập FastAPI + PostgreSQL + Docker

Dec 11, 2026 · @Gia Khánh

Nhóm này chiếm 15/40 câu ở đề giữa kỳ (FastAPI 6, Docker 6, PostgreSQL 3) và là 3/5 bài thực hành chấm tự động. Mục tiêu đến 12/12: viết lại được `main.py`, câu SQL, Dockerfile multi-stage và `compose.yaml` từ trí nhớ.

## Phạm vi cần luyện

| Mảng | Học (có trong slide) | Bỏ qua (ngoài slide) |
| --- | --- | --- |
| FastAPI | HTTP method, status code 2xx/4xx/5xx (200, 201, 401, 404, 422, 429, 500, 502), REST, JSON; `@app.get/post`, path và query parameter, `BaseModel` + `Field`, `response_model`, `APIRouter(prefix, tags)` + `include_router`, `Depends`, `HTTPException`, lifespan; `uvicorn app.main:app --reload --port 8000`, ASGI vs WSGI; `.env` với `load_dotenv` / `BaseSettings`; `TestClient` + pytest | OAuth2/JWT, WebSocket, BackgroundTasks, middleware, SQLModel, ORM sâu |
| PostgreSQL | Chuỗi `postgresql://user:pass@host:5432/db`; `CREATE TABLE` (SERIAL, VARCHAR, TEXT, TIMESTAMP DEFAULT now(), NOT NULL, PRIMARY KEY, REFERENCES); INSERT / SELECT / UPDATE / DELETE, ORDER BY, JOIN; `INSERT … RETURNING`; transaction + commit, ACID; asyncpg pool, `$1 $2`; Alembic `revision --autogenerate`, `upgrade head`; 3 lỗi: connection refused, relation does not exist, invalid input syntax | Index, view, trigger, stored procedure, window function, tối ưu truy vấn |
| Docker | Client / daemon / registry; image vs container, layer, writable layer, `repository:tag`; `run --rm -it -d -p --name --env-file`, `ps -a`, `start -ai`, `logs`, `exec`, `stop`, `rm`, `images`, `image inspect/history`, `build -t`, `tag/login/push/pull`; Dockerfile FROM, ENV, WORKDIR, COPY, RUN, USER, EXPOSE, CMD; layer cache; `.dockerignore`; multi-stage `AS build` + `COPY --from` | Kubernetes, Swarm, network driver nâng cao, Docker-in-Docker |
| Compose | `services`, `build`, `image`, `ports`, `env_file`, `depends_on`, named `volumes`; gọi DB bằng tên service; `up -d --build`, `ps`, `logs -f`, `down`, `down -v` | healthcheck nâng cao, profiles, scale |

Hai bẫy đã gặp ở giữa kỳ: `NOT NULL` vẫn nhận chuỗi rỗng `''`; một image tạo được nhiều container, layer read-only dùng chung.

## Lịch 2 ngày (11–12/12)

Mỗi buổi đi theo thứ tự cố định: **xem video → làm trên web luyện tập → làm bài tập tự làm**. Video xem tốc độ 1,25x, vừa xem vừa ghi lệnh vào giấy. Mã V1, W1, B1… tra ở các mục bên dưới.

| Buổi | Chủ đề | Xem (video → tài liệu) | Luyện online | Bài tự làm | Thời gian |
| --- | --- | --- | --- | --- | --- |
| T6 11/12 – buổi 1 | FastAPI: route, Pydantic, status code, router | V1, rồi V2 + V3 | W1 (đọc và gõ lại trong /docs) | B1, B2 | 90 phút |
| T6 11/12 – buổi 2 | SQL trên PostgreSQL | V4, V5 | W2 bài 1–18, rồi W3 mục Basic, Joins, Modifying data | B3 | 75 phút |
| T6 11/12 – buổi 3 | FastAPI nối PostgreSQL, Alembic, test | V6, đọc D4 (asyncpg) | — | B4 | 50 phút |
| T7 12/12 – buổi 1 | Docker CLI, image, layer, Dockerfile, multi-stage | V7, V8, đọc D6 | W4 (Play with Docker) | B5, B6 | 90 phút |
| T7 12/12 – buổi 2 | Compose: api + db + volume | V9 | W4 | B7, B8 | 60 phút |
| T7 12/12 – buổi 3 | Đề mô phỏng thực hành, máy trắng | — | — | B9 | 45 phút |

Ngày 13–14/12 chuyển sang nhóm CI/CD/EC2 (tab bên cạnh). Chiều 16/12 làm lại B9 một lần nữa, bấm giờ.

## Nguồn đọc: video trước, tài liệu sau

Tổng thời gian video khoảng 4 giờ (khoảng 3 giờ 15 ở tốc độ 1,25x). Phần nào video nói ngoài slide (SQLAlchemy ORM, JWT, Jinja2) thì tua qua.

### Video YouTube

| Mã | Video | Kênh | Độ dài | Xem phần nào, ứng với slide |
| --- | --- | --- | --- | --- |
| V1 | [FastAPI Course for Beginners](https://www.youtube.com/watch?v=tLKKmouUams) | freeCodeCamp | 1:04 | Xem hết: cài đặt, path/query parameter, request body + POST, PUT, DELETE (fastapi\_llm) |
| V2 | [Python FastAPI Tutorial (Part 4): Pydantic Schemas](https://www.youtube.com/results?search_query=Corey+Schafer+Python+FastAPI+Tutorial+Part+4+Pydantic+Schemas) | Corey Schafer | — | BaseModel, Field, response\_model, lỗi 422 (fastapi\_llm) |
| V3 | [Python FastAPI Tutorial (Part 8): Routers](https://www.youtube.com/results?search_query=Corey+Schafer+Python+FastAPI+Tutorial+Part+8+Routers+APIRouter) | Corey Schafer | — | APIRouter, prefix, tags, include\_router (week4) |
| V4 | [SQL Explained in 100 Seconds](https://www.youtube.com/watch?v=zsjvFFKOm3c) | Fireship | \~2 phút | Ôn khái niệm bảng, khoá, JOIN |
| V5 | [PostgreSQL in 100 Seconds](https://www.youtube.com/watch?v=n2Fluyr3lbc) | Fireship | \~2,5 phút | Postgres là gì, transaction, primary key (week4) |
| V6 | [Python FastAPI Tutorial (Part 15): PostgreSQL and Alembic](https://www.youtube.com/results?search_query=Corey+Schafer+Python+FastAPI+Tutorial+Part+15+PostgreSQL+Alembic) | Corey Schafer | — | Chuỗi DATABASE\_URL, Postgres trong Docker, Alembic revision/upgrade (week4). Video dùng SQLAlchemy, slide dùng asyncpg: chỉ lấy ý, code theo D4 |
| V7 | [Docker in 100 Seconds](https://www.youtube.com/watch?v=Gjnup-PuquQ) | Fireship | \~2 phút | Bức tranh tổng: Dockerfile → image → container (week5) |
| V8 | [Docker Crash Course for Absolute Beginners](https://www.youtube.com/watch?v=pg19Z8LL06w) | TechWorld with Nana | \~1:06 | Xem hết: image vs container, registry, run / ps / logs / -p / -d, Dockerfile, build (week5) |
| V9 | [Ultimate Docker Compose Tutorial](https://www.youtube.com/watch?v=SXwC9fSwct8) | TechWorld with Nana | 1:03 | services, ports, environment, depends\_on, volumes, up/down (chưa có slide) |

Video của Corey Schafer gắn link tìm kiếm vì mình chưa xác minh được link trực tiếp; mở kết quả đầu tiên, đúng tên "Python FastAPI Tutorial (Part N)". Video Corey Part 17 (testing) dùng httpx async, khác slide CI dùng TestClient, nên bỏ qua và đọc D3.

### Tài liệu (đọc sau video, tra khi làm bài)

| Mã | Tài liệu | Đọc mục nào |
| --- | --- | --- |
| D1 | [FastAPI Tutorial – User Guide](https://fastapi.tiangolo.com/tutorial/) | Request Body, Response Model, Handling Errors, Dependencies, Bigger Applications |
| D2 | [FastAPI – Settings and Environment Variables](https://fastapi.tiangolo.com/advanced/settings/) | BaseSettings + file .env |
| D3 | [FastAPI – Testing](https://fastapi.tiangolo.com/tutorial/testing/) | TestClient + assert status\_code (dùng cho B4 và CI) |
| D4 | [asyncpg – Usage](https://magicstack.github.io/asyncpg/current/usage.html) | create\_pool, fetch / fetchrow / execute, tham số $1 $2, transaction |
| D5 | [PostgreSQL Tutorial (chính thức)](https://www.postgresql.org/docs/current/tutorial.html) | Chương 2 (SQL), mục 3.3 Foreign Keys, 3.4 Transactions |
| D6 | [Docker – Multi-stage builds](https://docs.docker.com/build/building/multi-stage/) | AS build, COPY --from |
| D7 | [Docker Compose docs](https://docs.docker.com/compose/) | Quickstart, file compose.yaml |
| D8 | Sách Docker Deep Dive ch.5–8 và code mẫu `materials/llm_app/completed` | Chuẩn để so khi tự chấm |

## Web luyện tập online

Không có web luyện FastAPI dạng chấm điểm, nên FastAPI luyện thẳng bằng bài tự làm (B1, B2, B4) trên máy hoặc trong W4.

| Mã | Trang | Làm phần nào | Đạt khi |
| --- | --- | --- | --- |
| W1 | [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/) (gõ lại ví dụ, chạy thử ở /docs) | First Steps → Request Body → Response Model → Handling Errors | Mỗi ví dụ bấm Try it out → Execute ra đúng status code |
| W2 | [SQLBolt](https://sqlbolt.com/) | Bài 1–18: SELECT, WHERE, ORDER BY, JOIN, NULL, INSERT, UPDATE, DELETE, CREATE TABLE | Qua hết 18 bài, mỗi bài không xem đáp án |
| W3 | [PostgreSQL Exercises](https://pgexercises.com/) | Basic, Joins and Subqueries, Modifying data (bỏ Date, String, Recursive) | Đúng ≥ 80% câu ở 3 mục đó |
| W4 | [Play with Docker](https://labs.play-with-docker.com/) | Máy Linux có sẵn Docker trong trình duyệt, phiên 2 giờ, cần tài khoản Docker Hub. Dùng cho B5–B8 nếu máy mình chưa có Docker | Chạy được container và mở được cổng 8080 |
| W5 | [Killercoda – Ubuntu playground](https://killercoda.com/playgrounds/scenario/ubuntu) | Dự phòng khi W4 lỗi: terminal Ubuntu trong trình duyệt để chạy psql, Python, Docker | — |

SQLBolt dùng cú pháp chung (giống SQLite). Sau khi xong W2, làm W3 để quen đúng cú pháp PostgreSQL.

## Bài tập tự làm

B1–B8 cùng xây một dự án mới là **vocab-api** (sổ từ vựng), khác với chatbot trong slide để bạn không chép lại theo trí nhớ mà phải hiểu. B9 quay về đúng tên file, tên endpoint của bài thực hành chấm tự động. Quy tắc chung: đọc đề, viết code không nhìn tài liệu, chạy thử, rồi mới mở đáp án gập để so. Sai chỗ nào ghi vào Sổ lỗi ở tab chính.

### B1. API sổ từ vựng, chưa có DB (20 phút)

**Đề:** viết `main.py` lưu từ vựng trong một list Python.

1. `GET /health` trả `{"status": "ok"}`.
2. Schema `WordCreate`: `word` (chuỗi, ít nhất 1 ký tự), `meaning` (chuỗi, ít nhất 1 ký tự), `level` (số nguyên 1–5, mặc định 1). Schema `WordOut` có thêm `id`.
3. `POST /words` thêm từ, trả **201** và `WordOut`.
4. `GET /words` trả danh sách; có query `?level=3` để lọc.
5. `GET /words/{word_id}` trả một từ; không có thì **404** với `detail: "Word not found"`.
6. Chạy `uvicorn main:app --reload --port 8000`, thử bằng /docs và bằng `curl -X POST`.

**Đạt khi:** gửi `level: 9` ra 422; gửi `word: ""` ra 422; id không tồn tại ra 404; giải thích được vì sao 422 xảy ra trước khi hàm chạy.

- Đáp án tham khảo B1

  ```python
  from fastapi import FastAPI, HTTPException
  from pydantic import BaseModel, Field
  
  app = FastAPI()
  
  class WordCreate(BaseModel):
      word: str = Field(min_length=1)
      meaning: str = Field(min_length=1)
      level: int = Field(default=1, ge=1, le=5)
  
  class WordOut(WordCreate):
      id: int
  
  words: list[WordOut] = []
  
  @app.get("/health")
  def health():
      return {"status": "ok"}
  
  @app.post("/words", status_code=201, response_model=WordOut)
  def create_word(data: WordCreate):
      w = WordOut(id=len(words) + 1, **data.model_dump())
      words.append(w)
      return w
  
  @app.get("/words", response_model=list[WordOut])
  def list_words(level: int | None = None):
      return [w for w in words if level is None or w.level == level]
  
  @app.get("/words/{word_id}", response_model=WordOut)
  def get_word(word_id: int):
      for w in words:
          if w.id == word_id:
              return w
      raise HTTPException(status_code=404, detail="Word not found")
  ```

  ```bash
  curl -X POST http://localhost:8000/words -H "Content-Type: application/json" -d '{"word": "deploy", "meaning": "triển khai", "level": 2}'
  ```

### B2. Tách cấu trúc + `.env` (20 phút)

**Đề:** chuyển B1 sang cấu trúc giống `llm_app/completed`.

1. Tạo `app/main.py`, `app/routers/words.py`, `app/schemas/word.py`, `app/core/config.py` (mỗi thư mục có `__init__.py`).
2. Router dùng `APIRouter(prefix="/words", tags=["words"])`; `main.py` gọi `include_router`.
3. `config.py` dùng `BaseSettings` đọc `APP_NAME` và `DATABASE_URL` từ `.env`; `DATABASE_URL` bắt buộc (không có giá trị mặc định).
4. Tạo `.env` (giá trị thật), `.env.example` (chỉ tên biến), `.gitignore` có `.env`.
5. Chạy `uvicorn app.main:app --reload --port 8000`.

**Đạt khi:** xoá dòng `DATABASE_URL` trong `.env` thì app báo lỗi ngay khi khởi động; /docs hiện nhóm "words"; nói được `app.main` là module (file app/main.py), `:app` là biến FastAPI trong file đó, đảo thành `main.app:app` là sai.

- Đáp án tham khảo B2 (config.py)

  ```python
  from pydantic_settings import BaseSettings, SettingsConfigDict
  
  class Settings(BaseSettings):
      app_name: str = "vocab-api"
      database_url: str          # bắt buộc, thiếu là lỗi khi khởi động
      model_config = SettingsConfigDict(env_file=".env")
  
  settings = Settings()
  ```

  Cách của Buổi 3: `load_dotenv()` rồi `os.getenv("DATABASE_URL")`, nếu `None` thì `raise RuntimeError("Missing DATABASE_URL")`.

### B3. SQL viết tay trên PostgreSQL (25 phút)

**Chuẩn bị:** `docker run -d --name pg -e POSTGRES_USER=user -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=vocabdb -p 5432:5432 postgres:16`, rồi `docker exec -it pg psql -U user -d vocabdb`.

**Đề:** viết ra giấy trước, rồi gõ vào psql.

1. Bảng `decks`: `id` tự tăng, khoá chính; `name` tối đa 50 ký tự, bắt buộc; `created_at` mặc định thời điểm hiện tại.
2. Bảng `words`: `id` tự tăng; `deck_id` tham chiếu `decks(id)`; `word` tối đa 100 ký tự, bắt buộc; `meaning` kiểu TEXT, bắt buộc; `level` số nguyên mặc định 1.
3. Thêm 2 deck ("TOEIC", "DevOps") và 5 từ; một câu INSERT dùng `RETURNING id`.
4. Lấy các từ có `level >= 3`, sắp xếp theo `word`.
5. Lấy `word`, `meaning` kèm tên deck bằng JOIN.
6. Tăng level của một từ lên 1; xoá một từ.
7. Cố ý gây lỗi và ghi lại thông báo: (a) `SELECT * FROM wordz;` (b) thêm từ với `level = 'abc'` (c) thêm từ với `deck_id = 99` (d) thêm từ với `meaning = ''` (e) `docker stop pg` rồi kết nối lại.

**Đạt khi:** viết đúng câu JOIN không nhìn; nói trước được kết quả của 7d (được nhận, vì `''` không phải NULL).

- Đáp án tham khảo B3

  ```sql
  CREATE TABLE decks (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT now()
  );
  CREATE TABLE words (
    id SERIAL PRIMARY KEY,
    deck_id INT REFERENCES decks(id),
    word VARCHAR(100) NOT NULL,
    meaning TEXT NOT NULL,
    level INT DEFAULT 1
  );
  INSERT INTO decks (name) VALUES ('TOEIC'), ('DevOps');
  INSERT INTO words (deck_id, word, meaning, level)
  VALUES (2, 'deploy', 'triển khai', 3) RETURNING id;
  SELECT * FROM words WHERE level >= 3 ORDER BY word;
  SELECT w.word, w.meaning, d.name
  FROM words w JOIN decks d ON w.deck_id = d.id;
  UPDATE words SET level = level + 1 WHERE id = 1;
  DELETE FROM words WHERE id = 2;
  ```

  Lỗi: (a) relation "wordz" does not exist · (b) invalid input syntax for type integer · (c) violates foreign key constraint · (d) thành công · (e) connection refused.

### B4. Nối vocab-api với PostgreSQL + test (30 phút)

**Đề:** thay list ở B2 bằng hai bảng ở B3.

1. `app/db/database.py`: tạo pool bằng `asyncpg.create_pool(dsn=..., min_size=2, max_size=10)` trong `lifespan`, đóng pool khi tắt; hàm `get_conn` mượn một kết nối từ pool.
2. `POST /words` dùng `INSERT … RETURNING` với `$1 $2 $3`, nhận kết nối qua `Depends(get_conn)`.
3. `GET /words` dùng `SELECT … ORDER BY id`.
4. `GET /decks/{deck_id}/words` dùng JOIN; deck không có thì 404.
5. `tests/test_api.py`: `test_health` (200 và đúng JSON) và `test_bad_level` (422) bằng `TestClient`.

**Đạt khi:** tắt server, bật lại vẫn đọc được từ cũ; `pytest` xanh; giải thích được vì sao dùng `$1` thay vì ghép chuỗi (chống SQL injection) và vì sao cần pool.

- Đáp án tham khảo B4 (phần DB)

  ```python
  # app/db/database.py
  import asyncpg
  from fastapi import Request
  
  async def get_conn(request: Request):
      async with request.app.state.pool.acquire() as conn:
          yield conn
  
  # app/main.py
  from contextlib import asynccontextmanager
  
  @asynccontextmanager
  async def lifespan(app):
      app.state.pool = await asyncpg.create_pool(dsn=settings.database_url, min_size=2, max_size=10)
      yield
      await app.state.pool.close()
  
  app = FastAPI(lifespan=lifespan)
  
  # app/routers/words.py
  @router.post("", status_code=201, response_model=WordOut)
  async def create_word(data: WordCreate, conn=Depends(get_conn)):
      row = await conn.fetchrow(
          "INSERT INTO words (word, meaning, level) VALUES ($1, $2, $3) RETURNING id, word, meaning, level",
          data.word, data.meaning, data.level)
      return dict(row)
  ```

  asyncpg tự commit từng câu lệnh nếu không mở transaction; cần gộp nhiều câu thì dùng `async with conn.transaction():`. Với psycopg thì phải gọi `conn.commit()` sau INSERT.

### B5. Vòng đời container: đoán trước, chạy sau (15 phút)

**Đề:** trước mỗi lệnh, ghi ra giấy kết quả bạn đoán, rồi mới chạy.

1. `docker run --rm hello-world` → sau đó `docker ps -a` có thấy container này không?
2. `docker run -d --name web -p 8080:80 nginx:alpine` → `curl localhost:8080`. Cổng nào là của máy host?
3. `docker logs web`, `docker exec -it web sh` rồi `ls /usr/share/nginx/html`, thoát ra.
4. `docker stop web` → `docker ps` và `docker ps -a` khác nhau thế nào? `docker start web` có cần `-p` lại không?
5. `docker run -it --name lab ubuntu:24.04 bash`, tạo file `/tmp/a.txt`, `exit`. Container còn chạy không? `docker start -ai lab` rồi kiểm tra `/tmp/a.txt` còn không.
6. `docker rm -f web lab` → `docker images` còn `nginx:alpine` không? `docker image history nginx:alpine`: dòng nào có SIZE khác 0?

**Đạt khi:** đoán đúng ≥ 5/6 câu.

- Đáp án B5
  1. Không, `--rm` xoá container khi nó dừng. 2. 8080 là host, 80 là container. 4. `ps` chỉ hiện container đang chạy, `ps -a` hiện cả đã dừng; `start` giữ nguyên cấu hình cũ, không cần `-p`. 5. Dừng, vì tiến trình chính (bash) đã kết thúc; file còn, vì writable layer còn khi chưa `rm`. 6. Image còn; các dòng RUN/COPY/ADD có SIZE, các dòng ENV/EXPOSE/CMD là 0B (chỉ metadata).

### B6. Dockerfile, `.dockerignore`, multi-stage (25 phút)

**Đề:**

1. Viết Dockerfile một stage cho vocab-api: `python:3.12-slim`, `WORKDIR /app`, copy `requirements.txt` và cài trước, rồi copy code, chạy bằng user thường, `EXPOSE 8000`, CMD chạy uvicorn ở `0.0.0.0:8000`.
2. Viết `.dockerignore` loại `.env`, `.git`, `__pycache__/`, `.venv/`.
3. `docker build -t vocab-api:1.0 .` rồi `docker run --rm -p 8000:8000 --env-file .env vocab-api:1.0`; gọi /health.
4. Sửa 1 dòng trong `main.py`, build lại: bước `pip install` có hiện CACHED không? Đảo thứ tự thành `COPY . .` trước rồi build lại để so.
5. Viết lại thành multi-stage (stage `build` cài thư viện, stage cuối chỉ `COPY --from=build`), tag `vocab-api:1.1`, so kích thước bằng `docker images vocab-api`.

**Đạt khi:** /health chạy trong container; giải thích được 3 điều: vì sao copy `requirements.txt` trước, vì sao cần `--host 0.0.0.0`, vì sao image không được chứa `.env`.

- Đáp án tham khảo B6 (multi-stage)

  ```dockerfile
  FROM python:3.12-slim AS build
  WORKDIR /app
  COPY requirements.txt .
  RUN pip install --no-cache-dir --prefix=/install -r requirements.txt
  
  FROM python:3.12-slim
  ENV PYTHONUNBUFFERED=1
  WORKDIR /app
  COPY --from=build /install /usr/local
  COPY . .
  RUN useradd -m appuser
  USER appuser
  EXPOSE 8000
  CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
  ```

### B7. Compose: api + db + volume (25 phút)

**Đề:**

1. Viết `compose.yaml` gồm service `db` (image `postgres:16`, 3 biến `POSTGRES_USER/PASSWORD/DB`, named volume `pgdata` gắn vào `/var/lib/postgresql/data`) và service `api` (`build: .`, `env_file: .env`, `ports: "8000:8000"`, `depends_on: db`).
2. Trong `.env`, sửa host của `DATABASE_URL` từ `localhost` thành `db`.
3. `docker compose up -d --build` → `docker compose ps` → `docker compose logs -f api`.
4. Tạo bảng (chạy SQL của B3 qua `docker compose exec db psql -U user -d vocabdb`), POST 2 từ, GET lại.
5. `docker compose down` rồi `up -d`: dữ liệu còn không? `docker compose down -v` rồi `up -d`: còn không?

**Đạt khi:** câu 5 đoán đúng trước khi chạy; giải thích được vì sao `localhost` bên trong container api không phải là máy host hay container db.

- Đáp án tham khảo B7

  ```yaml
  services:
    db:
      image: postgres:16
      environment:
        POSTGRES_USER: user
        POSTGRES_PASSWORD: secret
        POSTGRES_DB: vocabdb
      volumes:
        - pgdata:/var/lib/postgresql/data
    api:
      build: .
      env_file: .env
      ports:
        - "8000:8000"
      depends_on:
        - db
  volumes:
    pgdata:
  ```

  `.env`: `DATABASE_URL=postgresql://user:secret@db:5432/vocabdb`. `down` giữ volume nên dữ liệu còn; `down -v` xoá volume nên mất.

### B8. Bắt lỗi có chủ đích (15 phút)

**Đề:** lần lượt gây từng lỗi, đọc log, điền bảng rồi sửa.

| # | Cách gây lỗi | Triệu chứng bạn thấy | Lệnh để tìm ra | Cách sửa |
| --- | --- | --- | --- | --- |
| 1 | Để `localhost` trong `DATABASE_URL` khi chạy compose |  |  |  |
| 2 | CMD ghi `main.app:app` |  |  |  |
| 3 | Chạy `docker run` không có `-p` |  |  |  |
| 4 | Hai container cùng `-p 8000:8000` |  |  |  |
| 5 | Xoá `DATABASE_URL` khỏi `.env` |  |  |  |
| 6 | Quên `--host 0.0.0.0` trong CMD |  |  |  |

**Đạt khi:** tự tìm ra nguyên nhân mỗi lỗi trong ≤ 2 phút.

- Đáp án B8
  1. Connection refused trong `docker compose logs api` → đổi host thành `db`. 2. Container thoát ngay, log báo không import được module → `app.main:app`. 3. Container chạy nhưng curl từ host không vào được → thêm `-p 8000:8000`. 4. Lỗi port is already allocated → đổi cổng host, ví dụ `-p 8001:8000`. 5. Container thoát với exit code 1, log báo thiếu biến → bổ sung `.env`. 6. Uvicorn chỉ nghe 127.0.0.1 bên trong container, từ host không vào được dù có `-p`.

### B9. Đề mô phỏng bài thực hành chấm tự động (45 phút, máy trắng)

**Đề:** từ thư mục rỗng, không mở tài liệu, dựng chatbot lưu lịch sử vào PostgreSQL rồi đóng gói Docker. Dùng đúng tên trong tiêu chí chấm (bộ chấm so từng chữ). `call_llm` trả chuỗi giả, không cần API key.

- [ ] Có `main.py`; có `GET /health` trả `{"status": "ok"}` và `POST /chat`
- [ ] `requirements.txt` có `fastapi`; `.env` liệt kê tên biến môi trường
- [ ] `CREATE TABLE messages` có cột `role` và `content`
- [ ] Hàm lưu dùng INSERT và có bước commit giao dịch rõ ràng; hàm đọc lịch sử dùng SELECT
- [ ] Endpoint chat và history gọi đúng hai hàm trên
- [ ] `.env.example` khai báo `DATABASE_URL`
- [ ] Dockerfile multi-stage (có `COPY --from`); `.dockerignore` có nội dung thật và loại `.env`
- [ ] Container chạy, `curl localhost:8000/health` trả `{"status": "ok"}`

**Đạt khi:** đủ 8 ô trong ≤ 45 phút. Mỗi lần làm, ghi lại ô nào tốn thời gian nhất. Bản mẫu "commit" ở tab Cấu trúc đề thi dùng `conn.commit()`; mình đoán bộ chấm tìm bước này trong code, nên dù dùng asyncpg cũng nên bọc INSERT trong `async with conn.transaction():` cho rõ.

# Luyện tập CI/CD + EC2 + HTTPS

Dec 11, 2026 · @Gia Khánh

Nhóm này chiếm 17/40 câu ở đề giữa kỳ (CI 7, Caddy/HTTPS 6, CD + EC2 + SSH 4) và là phần bạn mất điểm nhiều nhất (HTTPS 2,5/6). Phần thực hành chưa thấy bài CI/CD, nên mục tiêu chính là đọc YAML đoán kết quả và viết lại workflow, Caddyfile từ trí nhớ.

## Phạm vi cần luyện

| Mảng | Học (có trong slide) | Bỏ qua (ngoài slide) |
| --- | --- | --- |
| CI (Buổi 7) | Workflow / job / step / runner / trigger; `.github/workflows/ci.yml`; `on: push / pull_request`; `runs-on: ubuntu-latest`; `uses:` vs `run:`; `actions/checkout@v4`, `actions/setup-python@v5`; pytest + TestClient; cơ chế đỏ/xanh, đọc log; CI không tự sửa lỗi | Matrix build, cache nâng cao, self-hosted runner, reusable workflow |
| CD (Buổi 9) | Continuous Delivery vs Deployment; 3 loại secret (Organization / Repository / Environment), masking `***`; `docker/login-action@v3`, `docker/build-push-action@v5`, tag `latest` + `${{ github.sha }}`; `needs:`; `appleboy/ssh-action` (script chạy trên EC2); `docker compose pull / up -d`, `image prune -f`; 2 cách tạo `.env` trên server; healthcheck `curl -f … \|\| exit 1`; lỗi Permission denied (publickey), Docker login failed, exit 1 / 137 | Kubernetes, ArgoCD, blue-green, OIDC với AWS |
| EC2 (Buổi 8) | IaaS / PaaS / SaaS; AMI, instance type, key pair, Security Group (22 chỉ My IP, 80/443 mở 0.0.0.0/0, 8000 không mở); Free Tier; `chmod 400`, `ssh -i`; IP đổi khi stop/start nếu không có Elastic IP | VPC, IAM chi tiết, Auto Scaling, Load Balancer |
| Caddy + HTTPS (Buổi 10) | Reverse proxy, TLS termination; Caddyfile `<domain> { reverse_proxy localhost:8000 }`; Let's Encrypt cần tên miền + port 80; nip.io, bản ghi A; `systemctl reload caddy`, `journalctl -u caddy -f`; 3 lỗi cấp chứng chỉ | Nginx (chỉ để biết), certbot, load balancing |

Ba điều đã sai ở giữa kỳ: `script:` của ssh-action chạy trên EC2 chứ không trên runner; Caddy nhận HTTPS rồi chuyển HTTP nội bộ tới app; Let's Encrypt chỉ cấp chứng chỉ, không chuyển tiếp request.

## Lịch 13–16/12

Thứ tự mỗi buổi giữ như nhóm 1: **xem video → làm trên web luyện tập → làm bài tự làm**. 13–14/12 sát ngày thi TRR1 nên mỗi ngày chỉ khoảng 90 phút. Các bài dùng luôn repo vocab-api từ tab nhóm 1; chưa xong nhóm 1 thì dùng code mẫu `llm_app/completed`.

| Buổi | Chủ đề | Xem (video → tài liệu) | Luyện online | Bài tự làm | Thời gian |
| --- | --- | --- | --- | --- | --- |
| CN 13/12 | CI: workflow, job, step, runner, trigger, test đỏ/xanh | V1, V2, đọc D1 | W1, rồi W2 (bước 1–4) | C1, C2, C3 | 90 phút |
| T2 14/12 | CD: secrets, Docker Hub, needs, deploy qua SSH | Xem lại phần CD của V2, đọc D2, D3 | W3 (nếu còn giờ), W4 để soát YAML | C4, C5 | 90 phút |
| Tối T3 15/12 (sau thi TRR1) | EC2, reverse proxy, HTTPS, Caddy | V3, V4, V5, đọc D4, D5 | W5 | C6, C7, C8 | 60 phút |
| Sáng T4 16/12 | Tổng hợp, viết tay cả pipeline | — | — | C9 (+ C6 phần AWS nếu có tài khoản) | 45 phút |

Chiều 16/12 làm bài tổng hợp ở tab chính (mục 6), trong đó bước CI/CD dùng lại C2 và C4.

## Nguồn đọc: video trước, tài liệu sau

Nhóm này video ít hơn vì slide đã cụ thể; điểm bị mất ở giữa kỳ nằm ở chỗ hiểu sai luồng (ai chạy ở đâu, Caddy làm gì), nên video chọn ra tập trung vào luồng.

### Video YouTube

| Mã | Video | Kênh | Độ dài | Xem phần nào, ứng với slide |
| --- | --- | --- | --- | --- |
| V1 | [DevOps CI/CD Explained in 100 Seconds](https://www.youtube.com/watch?v=scEDHsr3APg) | Fireship | \~2 phút | CI khác CD, vì sao cần pipeline (CI, CD) |
| V2 | [GitHub Actions Tutorial – Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI) | TechWorld with Nana | — | Xem hết: workflow / job / step / runner / event, `uses` vs `run`, secrets, build + push image lên Docker Hub (CI, CD) |
| V3 | [Proxy vs Reverse Proxy](https://www.youtube.com/watch?v=4NB0NDtOwIQ) | ByteByteGo | 5:17 | Reverse proxy đứng trước server, TLS termination (reverse\_proxy\_https) |
| V4 | [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) | ByteByteGo | — | Chứng chỉ, CA, bắt tay TLS (reverse\_proxy\_https) |
| V5 | [Python FastAPI Tutorial (Part 18): Deploy to a VPS – Security, Nginx, SSL](https://www.youtube.com/results?search_query=Corey+Schafer+Python+FastAPI+Tutorial+Part+18+Deploy+to+a+VPS) | Corey Schafer | — | Phần SSH bằng khoá, firewall mở cổng nào, trỏ tên miền, lấy chứng chỉ (cloudcomputing, reverse\_proxy\_https). Video dùng Nginx + certbot; slide dùng Caddy, nên bỏ phần cấu hình Nginx |

Mình chưa tìm được video riêng về EC2 hay Caddy mà xác minh được nội dung, nên hai phần này học bằng tài liệu chính thức D4, D5 (đều ngắn, có hình).

### Tài liệu

| Mã | Tài liệu | Đọc mục nào |
| --- | --- | --- |
| D1 | [GitHub Actions documentation](https://docs.github.com/en/actions) | Understanding GitHub Actions; Workflow syntax (`on`, `jobs`, `runs-on`, `steps`, `needs`); Using secrets |
| D2 | [docker/build-push-action](https://github.com/docker/build-push-action) và [docker/login-action](https://github.com/docker/login-action) | Ví dụ trong README: login Docker Hub, build + push nhiều tag |
| D3 | [appleboy/ssh-action](https://github.com/appleboy/ssh-action) | `host`, `username`, `key`, `script`; ghi nhớ `script` chạy trên server |
| D4 | [AWS – Tutorial 2: Launch a test EC2 instance and connect to it](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/tutorial-launch-a-test-ec2-instance.html) | AMI, instance type, key pair, security group, SSH vào máy |
| D5 | [Caddy – Reverse proxy quick-start](https://caddyserver.com/docs/quick-starts/reverse-proxy) và [Caddy – HTTPS quick-start](https://caddyserver.com/docs/quick-starts/https) | Caddyfile `reverse_proxy`, điều kiện để có HTTPS tự động (tên miền, cổng 80 và 443) |
| D6 | [nip.io](https://nip.io/) | Vì sao `<IP>.nip.io` trỏ về đúng IP mà không cần mua tên miền |
| D7 | Slide CI, CD, cloudcomputing, reverse\_proxy\_https | Chuẩn cuối cùng khi tự chấm; cái gì khác video thì theo slide |

## Web luyện tập online

| Mã | Trang | Làm phần nào | Đạt khi |
| --- | --- | --- | --- |
| W1 | [GitHub Skills – Hello GitHub Actions](https://github.com/skills/hello-github-actions) | Cả 5 bước: tạo file workflow, thêm job, thêm step `run`, xem workflow chạy, merge PR (dưới 30 phút). Tạo repo public để không tốn phút Actions | Hoàn thành bước 5 |
| W2 | [GitHub Skills – Test with Actions](https://github.com/skills/test-with-actions) | Chạy test Python, thêm workflow test, sửa test hỏng, bắt test phải xanh mới được merge. Bước coverage là ngoài slide, làm nhanh cho biết | Xong bước "require tests to pass" |
| W3 | [GitHub Skills – Publish Docker Images](https://github.com/skills/publish-docker-images) | Tuỳ chọn. Khoá này đẩy image lên GitHub Container Registry, slide dùng Docker Hub; cách dùng `login-action` và `build-push-action` giống nhau | Image xuất hiện trong mục Packages |
| W4 | [actionlint playground](https://rhysd.github.io/actionlint/) | Dán file workflow viết tay vào, bấm Check để bắt lỗi cú pháp, sai tên khoá, sai `needs` trước khi push | Hiện "No error was detected" ngay lần đầu |
| W5 | [Killercoda – Ubuntu playground](https://killercoda.com/playgrounds/scenario/ubuntu) | Máy Ubuntu trong trình duyệt đóng vai "EC2" khi không có AWS: `ssh-keygen`, `chmod 400`, `apt install caddy`, `systemctl reload caddy`, `journalctl -u caddy` | Chạy được cả chuỗi lệnh C6 mà không tra cứu |

Không có web nào giả lập AWS EC2 miễn phí. Nếu không có tài khoản AWS, phần EC2 luyện bằng W5 + đọc D4, vì phần này nhiều khả năng chỉ ra trắc nghiệm (lý thuyết, lệnh, đọc YAML), không bắt thao tác trên AWS.

## Bài tập tự làm

C1–C9 dùng tiếp repo **vocab-api** (repo public trên GitHub để không tốn phút Actions). Viết YAML ra giấy hoặc editor tắt gợi ý, dán vào W4 để soát, rồi mới push. Đáp án gập lại để tự chấm; sai chỗ nào ghi vào Sổ lỗi ở tab chính.

### C1. Đọc workflow, đoán kết quả (15 phút, chỉ dùng giấy)

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: pytest
      - run: docker build -t vocab-api .
```

1. Push lên nhánh `dev` thì workflow có chạy không?
2. Mở pull request từ `dev` vào `main` thì sao?
3. File có mấy workflow, mấy job, mấy step?
4. `pytest` có 1 test hỏng: step `docker build` có chạy không, workflow màu gì?
5. Xoá step `actions/checkout@v4` thì step nào hỏng đầu tiên, vì sao?
6. Các step chạy trên máy nào? Lần chạy sau có còn file của lần trước không?
7. `uses:` khác `run:` thế nào?
8. CI có tự sửa lỗi trong code không?

**Đạt khi:** đúng ≥ 7/8.

- Đáp án C1
  1. Không, trigger push chỉ lọc nhánh `main`. 2. Có, vì có trigger `pull_request` vào `main`. 3. 1 workflow, 1 job (`test`), 5 step. 4. Không chạy, step đỏ dừng cả job; workflow đỏ. 5. `pip install -r requirements.txt` hỏng vì runner chưa có mã nguồn. 6. Trên runner `ubuntu-latest` (máy ảo GitHub cấp), mỗi lần là máy mới nên không còn file cũ. 7. `uses` gọi một action có sẵn, `run` chạy lệnh shell. 8. Không, CI chỉ chạy kiểm tra nhất quán và báo sớm.

### C2. Viết `ci.yml` rồi làm đỏ có chủ đích (25 phút)

**Đề:**

1. Viết lại `.github/workflows/ci.yml` như C1 từ trí nhớ, cho vocab-api (có `tests/test_api.py` từ B4).
2. Soát bằng W4, push lên `main`, mở tab Actions: workflow phải xanh ngay lần đầu.
3. Lần lượt gây 4 lỗi, mỗi lỗi một commit, rồi sửa lại: (a) đổi `assert ... == 200` thành `== 201`; (b) xoá `httpx` khỏi `requirements.txt` (TestClient cần httpx); (c) thụt lề sai một dòng `- run:`; (d) gõ `FORM` thay `FROM` trong Dockerfile.

**Đạt khi:** với mỗi lần đỏ, đi được Actions → lần chạy → job → step và chỉ đúng dòng log gây lỗi; nói được lỗi (c) khác 3 lỗi kia ở chỗ nào.

- Đáp án C2 (câu hỏi cuối)

  (c) là lỗi cú pháp YAML nên GitHub không dựng được workflow, báo lỗi ngay ở file workflow chứ không có job nào chạy. (a) đỏ ở step `pytest`, (b) đỏ ở `pytest` với lỗi import, (d) đỏ ở step `docker build`.

### C3. Pull request bị chặn khi test đỏ (15 phút)

**Đề:**

1. Settings → Branches (hoặc Rules) → thêm quy tắc cho `main`: bắt buộc pull request và bắt buộc check `test` xanh.
2. Tạo nhánh `feature/level-filter`, thêm route `GET /words?level=` kèm một test cố ý sai, push, mở PR vào `main`.
3. Quan sát nút Merge, sửa test, push lại, merge.

**Đạt khi:** PR đỏ không merge được, PR xanh merge được; giải thích được vì sao đây là lợi ích chính của CI khi làm nhóm (final project cần feature branch + PR).

### C4. `push-image.yml`: đẩy image lên Docker Hub (25 phút)

**Chuẩn bị:** Docker Hub → Account settings → Personal access tokens → tạo token. GitHub repo → Settings → Secrets and variables → Actions → thêm `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`.

**Đề:**

1. Workflow chạy khi push lên `main`, gồm 2 job: `test` (như C2) và `build-push`.
2. `build-push` chỉ chạy sau khi `test` xanh.
3. `build-push`: checkout → `docker/login-action@v3` dùng 2 secret → `docker/build-push-action@v5` với `push: true` và 2 tag: `latest` và mã commit.
4. Thêm tạm một step `run: echo ${{ secrets.DOCKERHUB_TOKEN }}` để xem log in ra gì, rồi xoá đi.

**Đạt khi:** Docker Hub có image với 2 tag sau mỗi push; trả lời được: vì sao dùng access token chứ không dùng mật khẩu; tag SHA dùng để làm gì; test đỏ thì `build-push` có chạy không.

- Đáp án tham khảo C4

  ```yaml
  name: Build and push
  on:
    push:
      branches: [main]
  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-python@v5
          with:
            python-version: "3.12"
        - run: pip install -r requirements.txt
        - run: pytest
    build-push:
      needs: test
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: docker/login-action@v3
          with:
            username: ${{ secrets.DOCKERHUB_USERNAME }}
            password: ${{ secrets.DOCKERHUB_TOKEN }}
        - uses: docker/build-push-action@v5
          with:
            context: .
            push: true
            tags: |
              ${{ secrets.DOCKERHUB_USERNAME }}/vocab-api:latest
              ${{ secrets.DOCKERHUB_USERNAME }}/vocab-api:${{ github.sha }}
  ```

  Log in ra `***` (masking). Token thu hồi được và giới hạn quyền, lộ thì không mất tài khoản. Tag SHA gắn image với đúng commit, cần thì kéo lại bản cũ (rollback). Test đỏ thì `build-push` không chạy vì `needs: test`.

### C5. `deploy.yml`: triển khai qua SSH (25 phút)

**Đề:** thêm job `deploy` vào workflow C4. Không có EC2 thì vẫn viết đủ, soát bằng W4 và trả lời câu hỏi; phần chạy thật để dành cho C6.

1. `deploy` chạy sau `build-push`.
2. Dùng `appleboy/ssh-action@v1.0.3` với 3 secret `EC2_HOST`, `EC2_USERNAME`, `EC2_SSH_KEY`.
3. `script`: vào `/home/ubuntu/app` → ghi `.env` từ secret `DATABASE_URL` → `docker compose pull` → `docker compose up -d` → `docker image prune -f`.
4. Thêm step healthcheck: `curl -f http://${{ secrets.EC2_HOST }}:8080/health || exit 1` (theo slide).
5. Trả lời: `script` chạy ở đâu? Step healthcheck chạy ở đâu? Private key nằm ở đâu, public key nằm ở đâu? Có mấy cách tạo `.env` trên server?

Healthcheck của slide gọi thẳng cổng 8080 trên IP công khai, tức là cổng đó phải mở trong Security Group. Khi đã có Caddy (C7), chỉ mở 80/443 và đổi healthcheck thành `curl -f https://<IP>.nip.io/health || exit 1`. Nếu đề hỏi theo slide thì trả lời theo slide.

**Đạt khi:** W4 không báo lỗi; trả lời đúng cả 4 câu ở bước 5.

- Đáp án tham khảo C5

  ```yaml
    deploy:
      needs: build-push
      runs-on: ubuntu-latest
      steps:
        - uses: appleboy/ssh-action@v1.0.3
          with:
            host: ${{ secrets.EC2_HOST }}
            username: ${{ secrets.EC2_USERNAME }}
            key: ${{ secrets.EC2_SSH_KEY }}
            script: |
              cd /home/ubuntu/app
              echo "DATABASE_URL=${{ secrets.DATABASE_URL }}" > .env
              docker compose pull
              docker compose up -d
              docker image prune -f
        - name: Healthcheck
          run: curl -f http://${{ secrets.EC2_HOST }}:8080/health || exit 1
  ```

  `script` chạy trên EC2 qua SSH; healthcheck chạy trên runner. Private key nằm trong secret `EC2_SSH_KEY` (dán cả dòng BEGIN/END của file .pem), runner dùng nó để SSH; public key nằm trong `~/.ssh/authorized_keys` trên EC2. Hai cách tạo `.env`: SSH vào tạo tay một lần, hoặc ghi từ secrets trong `script` như trên. Trên server, `compose.yaml` dùng `image: <user>/vocab-api:latest` thay cho `build: .`.

### C6. Dựng "server" bằng tay (30 phút; EC2 thật hoặc W5)

**Đề:**

1. Có AWS: launch instance Ubuntu, loại Free Tier, tạo key pair `.pem`, Security Group gồm 22 chỉ "My IP", 80 và 443 mở `0.0.0.0/0`, **không** mở 8000. Không có AWS: mở W5 và bỏ qua phần console.
2. `chmod 400 my-key.pem` → `ssh -i my-key.pem ubuntu@<IP>`.
3. Cài Docker + Compose, `sudo usermod -aG docker ubuntu`, thoát ra SSH lại.
4. Tạo `/home/ubuntu/app` có `compose.yaml` (dùng image trên Docker Hub từ C4) và `.env`, chạy `docker compose up -d`, rồi `curl localhost:8000/health` ngay trên server.
5. Ghi lại IP công khai, stop rồi start instance, xem IP có đổi không. Xong thì **stop hoặc terminate** để không mất tiền.

**Đạt khi:** gọi được /health trên server; nói được vì sao không gọi được `http://<IP>:8000` từ máy mình (Security Group chặn 8000) và vì sao IP đổi (không gắn Elastic IP).

### C7. Caddy làm reverse proxy + HTTPS (20 phút)

**Đề, phần A (trên máy mình):**

1. Thêm service `caddy` vào `compose.yaml` của B7: image `caddy:2`, ports `80:80` và `443:443`, mount `./Caddyfile:/etc/caddy/Caddyfile` và volume `caddy_data:/data`.
2. `Caddyfile`: `localhost { reverse_proxy api:8000 }`. Bỏ `ports` của service `api`.
3. `docker compose up -d` → `curl -k https://localhost/health`.

**Phần B (trên EC2 ở C6, nếu có):** cài Caddy lên máy, sửa `/etc/caddy/Caddyfile` thành `<IP>.nip.io { reverse_proxy localhost:8000 }` → `sudo systemctl reload caddy` → mở `https://<IP>.nip.io/health`, thấy ổ khoá. Đóng cổng 80 trong Security Group, xoá chứng chỉ cũ, reload, đọc `sudo journalctl -u caddy -f`.

**Đạt khi:** API chạy qua HTTPS dù `api` không mở cổng ra ngoài; giải thích được vì sao phần A viết `api:8000` còn phần B viết `localhost:8000`; nói được 3 nguyên nhân cấp chứng chỉ thất bại.

- Đáp án C7

  Phần A: Caddy là một container trong cùng mạng compose nên gọi app bằng tên service `api`. Phần B: Caddy cài thẳng trên máy EC2, app publish cổng 8000 ra máy đó nên là `localhost:8000`. Caddy nhận HTTPS ở 443, giải mã (TLS termination) rồi chuyển HTTP thường vào app. Ba nguyên nhân lỗi chứng chỉ: cổng 80 bị đóng (Let's Encrypt xác minh qua cổng 80), tên miền / nip.io trỏ sai IP, chạm giới hạn số lần cấp (rate limit). Với `localhost`, Caddy tự cấp chứng chỉ nội bộ nên cần `curl -k`.

### C8. Chẩn đoán lỗi (15 phút)

**Đề:** với mỗi tình huống, viết nguyên nhân và lệnh / chỗ để kiểm tra, rồi mới mở đáp án.

| # | Tình huống |
| --- | --- |
| 1 | `ssh -i my-key.pem ubuntu@<IP>` báo `Connection timed out` |
| 2 | SSH báo `Permissions 0644 for 'my-key.pem' are too open` |
| 3 | Step `appleboy/ssh-action` báo `Permission denied (publickey)` |
| 4 | Step `docker/login-action` báo unauthorized / login failed |
| 5 | `docker compose ps` trên EC2 thấy api `Exited (137)`; lần khác thấy `Exited (1)` |
| 6 | Step healthcheck `curl -f` đỏ, log có 502 hoặc 503 |
| 7 | `journalctl -u caddy` báo xác minh ACME thất bại |
| 8 | Sau khi stop/start EC2, `https://<IP cũ>.nip.io` không vào được |
| 9 | Log Actions in `***` thay vì token |
| 10 | `http://<IP>:8000` không vào được nhưng `https://<IP>.nip.io` vào được |

**Đạt khi:** đúng ≥ 8/10.

- Đáp án C8
  1. Security Group không cho cổng 22 từ IP hiện tại của bạn (IP mạng nhà/trường đổi), hoặc instance đang stopped. 2. `chmod 400 my-key.pem`. 3. Secret `EC2_SSH_KEY` sai hoặc thiếu dòng BEGIN/END, sai `EC2_USERNAME` (Ubuntu là `ubuntu`), hoặc public key tương ứng không có trên server. 4. Token sai/hết hạn, hoặc gõ sai tên secret nên giá trị rỗng. 5. 137 = tiến trình bị kill, thường do hết RAM; 1 = app lỗi khi khởi động, xem `docker compose logs api` (hay gặp: thiếu `.env`). 6. App chưa lên hoặc container đã chết; `curl -f` trả mã lỗi khi HTTP ≥ 400 nên step đỏ. 7. Cổng 80 đóng, tên miền trỏ sai IP, hoặc rate limit. 8. IP công khai đã đổi; sửa Caddyfile và secret `EC2_HOST`, hoặc gắn Elastic IP. 9. Bình thường: GitHub che secret trong log (masking). 10. Đúng thiết kế: 8000 không mở ra Internet, mọi truy cập đi qua Caddy.

### C9. Viết tay cả hệ thống + đúng/sai tiếng Anh (25 phút, giấy trắng)

**Đề:**

1. Vẽ hai luồng: (a) `git push` → test → build-push → deploy → EC2 pull và chạy; (b) trình duyệt → DNS/nip.io → Caddy :443 → api :8000 → db.
2. Viết một file workflow gộp đủ 3 job `test`, `build-push`, `deploy` với `needs` đúng thứ tự; viết Caddyfile; kẻ bảng Security Group (cổng, nguồn, lý do).
3. So với C2, C4, C5 và slide; sai chỗ nào ghi Sổ lỗi.
4. Ghi True/False cho 8 câu sau (đúng dạng đề):

- [ ] The `script` in `appleboy/ssh-action` runs on the GitHub-hosted runner.
- [ ] A job with `needs: build-push` starts only after `build-push` succeeds.
- [ ] If you `echo` a secret in a step, the log shows its value in plain text.
- [ ] Continuous Delivery always releases every change to production automatically, with no manual approval.
- [ ] Caddy terminates TLS and forwards requests to the app over plain HTTP on the server.
- [ ] Let's Encrypt forwards HTTPS traffic from users to your application.
- [ ] Port 8000 should be open to 0.0.0.0/0 so users can reach the API.
- [ ] Tagging images with the commit SHA makes it possible to roll back to an exact version.

**Đạt khi:** phần 2 viết xong trong ≤ 15 phút, đúng cú pháp; phần 4 đúng 8/8.

- Đáp án C9 phần 4

  F · T · F (bị che thành `***`) · F (đó là Continuous Deployment; Delivery dừng ở bước sẵn sàng phát hành, cần duyệt tay) · T · F (Let's Encrypt chỉ cấp chứng chỉ) · F · T

# Chi tiết từ sách: những điểm slide chỉ nhắc qua

Tab này gom các chi tiết trong Pro Git, The Linux Command Line và Docker Deep Dive mà slide nói ngắn hoặc bỏ qua, nhưng rất dễ thành câu bẫy kiểu "đoán kết quả" trong đề. Phạm vi thi vẫn theo slide; chỉ đọc các chương ứng với slide (cột Nguồn ghi trang PDF). Các chương ngoài slide (Pro Git ch.4–10, Linux ch.5, 7, 8, 12–36, Docker ch.9–11 về Swarm và bảo mật) không cần học.

## Git (Pro Git ch.1–3)

| Chi tiết dễ ra đề | Nguồn |
| --- | --- |
| `git diff` không tham số so working tree với staging, KHÔNG phải với commit cuối. Stage hết rồi thì `git diff` rỗng. `--staged` và `--cached` là một | Git Basics, tr.39–42 |
| `git add` stage nội dung đúng lúc chạy; sửa tiếp thì file vừa staged vừa modified (`status -s` hiện `MM`: cột trái là staging, cột phải là working tree; `??` là untracked, `A` là mới thêm) | Git Basics, tr.35–37 |
| `.gitignore`: `/TODO` chỉ ở thư mục gốc; `build/` là thư mục; `!lib.a` phủ định; `doc/*.txt` không vào thư mục con; `doc/**/*.pdf` vào mọi cấp | Git Basics, tr.38 |
| `commit -a` chỉ tự stage file đã tracked; file mới vẫn phải `git add` | Git Basics, tr.43 |
| Xóa bằng `rm` thường thì "deleted" chưa staged; `git rm` mới stage việc xóa; file đã sửa phải `git rm -f`; `git rm --cached` giữ file trên đĩa. `git mv` = `mv` + `git rm` + `git add` (Git không lưu metadata đổi tên) | Git Basics, tr.44–46 |
| `log --oneline` = `--pretty=oneline --abbrev-commit`; lọc `-2`, `--since=2.weeks`, `--author`, `--grep`, `-S` (pickaxe), `-- path`, `--no-merges`. Author là người viết, committer là người áp commit | Git Basics, tr.46–52 |
| `commit --amend` THAY commit cũ bằng commit mới; chỉ amend khi chưa push. `reset HEAD <file>` = `restore --staged <file>` (an toàn). `checkout -- <file>` = `restore <file>` (mất hẳn thay đổi chưa commit). Đã commit thì gần như luôn khôi phục được | Git Basics, tr.52–56 |
| `fetch` không merge, không đổi working tree; `push` bị từ chối nếu người khác push trước; `remote rename pb paul` đổi luôn `pb/master` thành `paul/master`; `remote remove` xóa cả remote-tracking branch | Git Basics, tr.56–61 |
| Tag: `tag -l "v1.8.5*"` BẮT BUỘC có `-l` khi dùng wildcard; annotated lưu tagger, ngày, message; lightweight chỉ là checksum. `push` KHÔNG đẩy tag: `push origin v1.5` hoặc `--tags`; `tag -d` chỉ xóa local, xóa remote bằng `push origin --delete <tag>`. Checkout tag → detached HEAD | Git Basics, tr.61–66 |
| `git add` + `commit` 3 file tạo 5 object: 3 blob, 1 tree, 1 commit. Branch là file 41 byte (40 ký tự SHA-1 + xuống dòng). `git log` mặc định chỉ hiện nhánh đang đứng; muốn thấy hết thì `--all` | Git Branching, tr.69–75 |
| Conflict: Git dừng lại, chưa tạo merge commit; status ghi "Unmerged paths … both modified". Phần trên `=======` là HEAD (nhánh đang đứng), phần dưới là nhánh được merge vào. Sửa xong phải `git add` rồi `git commit` | Git Branching, tr.80–84 |
| `--merged` / `--no-merged` so với nhánh hiện tại, hoặc nhánh ghi thêm: `git branch --no-merged master`. Branch và merge hoàn toàn local, không liên lạc server | Git Branching, tr.85–91 |
| `origin` không đặc biệt (`clone -o booyah` → `booyah/master`). `push origin serverfix:awesomebranch` đẩy lên tên khác. Fetch nhánh mới chỉ có `origin/serverfix` không sửa được. `@{u}` = upstream. Số ahead/behind của `-vv` chỉ tính tới lần fetch cuối | Git Branching, tr.91–100 |
| Rebase tạo commit MỚI (SHA khác, C4'); snapshot cuối giống hệt merge, chỉ khác hình dạng lịch sử. Không rebase commit đã push mà người khác dựa vào; nếu lỡ thì `git pull --rebase` | Git Branching, tr.101–110 |
| SSH key: `~/.ssh/id_rsa` (private) + `id_rsa.pub` (public); server lưu public key trong `~/.ssh/authorized_keys`, quyền `.ssh` 700, `authorized_keys` 600; `ssh-copy-id` tự động hoá | Git on the Server, tr.118–119 |

## Linux (The Linux Command Line ch.2–4, 6, 9–11, 16)

| Chi tiết dễ ra đề | Nguồn |
| --- | --- |
| `cd` không đối số về home; `cd -` về thư mục trước; `cd ~bob`; `./` có thể bỏ. Tên file phân biệt hoa thường; Linux không dùng đuôi file để biết loại (dùng lệnh `file`) | ch.2–3, tr.31–40 |
| `ls -A` không hiện `.` và `..`; `-d` xem chính thư mục; `-F` thêm `/` sau thư mục; `-S` theo kích thước; `-t` theo thời gian; `-r` đảo. Cột 2 của `ls -l` là số hard link | ch.3, tr.38–41 |
| `[!abc]` = `[^abc]`; `[![:digit:]]*` là file không bắt đầu bằng số; tránh `[A-Z]` vì phụ thuộc locale; loại `.` và `..` bằng `.[!.]*` hoặc `.??*` | ch.4, tr.51–53 |
| `cp` và `mv` mặc định ghi đè IM LẶNG (cần `-i`). `cp -a` giữ owner và quyền; `-u` chỉ copy file mới hơn. `cp -r dir1 dir2` và `mv dir1 dir2`: dir2 chưa có thì tạo/đổi tên, dir2 có rồi thì dir1 nằm TRONG dir2. `rm -f` đè `-i`; `rm * .html` (dấu cách lạc) xóa hết | ch.4, tr.55–59 |
| Hard link: cùng inode, không qua filesystem khác, không trỏ thư mục, xóa 1 link thì dữ liệu còn đến khi hết link (3 hard link thì cột link = 4). Symlink: chứa đường dẫn dạng text, kích thước = số ký tự (`../fun` = 6), đường dẫn tương đối tính từ vị trí link, xóa đích thì link hỏng, `rm` link không xóa đích | ch.4, tr.59–66 |
| `>` luôn ghi từ đầu: lệnh lỗi vẫn làm file thành 0 byte; `> file` một mình = tạo file rỗng. Gộp lỗi: `> out.txt 2>&1` (đảo thứ tự `2>&1 > out.txt` thì lỗi vẫn ra màn hình), `&>`, `&>>`; bỏ lỗi `2> /dev/null`. `ls > less` ghi đè chương trình less | ch.6, tr.81–88 |
| `uniq` cần input đã sort, `uniq -d` chỉ hiện dòng trùng; `wc` in dòng/từ/byte; `grep -i -v -l -w`; `head -n -5` bỏ 5 dòng cuối, `tail -n +6` từ dòng 6; `tee` ghi file và vẫn đẩy tiếp vào pipe | ch.6, tr.88–93 |
| Quyền trên thư mục: `r` chỉ liệt kê tên (thiếu `x` thì không xem thông tin); `w` trên FILE không cho đổi tên/xóa file (do quyền thư mục quyết định); `x` trên thư mục cho `cd` và `ls -l`. Script phải có cả `r` mới chạy. Symlink luôn hiện `rwxrwxrwx` giả | ch.9, tr.119–122 |
| Chỉ owner hoặc root được chmod. `+x` = `a+x`; `go=rw` xóa `x` nếu có. umask: file gốc 666 → umask 0002 ra 664, 0022 ra 644; umask chỉ giữ tới hết phiên | ch.9, tr.122–127 |
| Quyền đặc biệt: setuid 4000 (`u+s`, `-rwsr-xr-x`), setgid 2000 (`g+s`, `drwxrwsr-x`: file mới nhận group của thư mục), sticky 1000 (`+t`, `drwxrwxrwt` như /tmp). Ví dụ nhóm music: `chmod 2775` = `g+s` + 775 | ch.9, tr.127–133 |
| `su -` cần mật khẩu của user đích và mở login shell; `sudo` cần mật khẩu của MÌNH, cấu hình trong /etc/sudoers, không mở shell mới; `sudo -i`, `sudo -l`. `chown bob:` = owner bob + group đăng nhập của bob; `chown :admins` chỉ đổi group; `usermod -a -G` = `--append --groups` | ch.9, tr.128–135 |
| `kill` mặc định gửi TERM (15); KILL (9) không chặn được; INT (2) = Ctrl-c; TSTP = Ctrl-z. `ps x` mọi tiến trình của mình, `ps aux` mọi user; init/systemd là PID 1 | ch.10, tr.138–150 |
| Biến shell chỉ ở shell hiện tại; `export` biến thành biến môi trường cho tiến trình con; tiến trình con không đổi được môi trường của cha; biến tạm cho 1 lệnh: `VAR=x lenh`. `printenv` chỉ biến môi trường, `set` có cả biến shell. `~/.bashrc` được đọc gần như mọi lúc | ch.11, tr.158–170 |
| SSH giải quyết 2 việc: xác thực máy chủ (chống man-in-the-middle) và mã hoá phiên; server nghe TCP 22. Lần đầu lưu fingerprint vào `~/.ssh/known_hosts`; cảnh báo "REMOTE HOST IDENTIFICATION HAS CHANGED" thì xóa bằng `ssh-keygen -R host`. `ssh host 'ls *' > local.txt` (nháy đơn để glob chạy bên remote) | ch.16, tr.248–252 |
| `ping` gửi ICMP ECHO\_REQUEST, có thể bị firewall chặn; `traceroute` hiện từng hop, `* * *` là router không trả lời. `curl -o`, `-O`, `-s`, `-v`. ftp/telnet gửi mật khẩu dạng cleartext | ch.16, tr.241–248 |

## Docker (Docker Deep Dive ch.4–8)

| Chi tiết dễ ra đề | Nguồn |
| --- | --- |
| Client nói với daemon qua Unix socket `/var/run/docker.sock` (qua mạng: port 2375 không TLS, 2376 có TLS). `docker version` lỗi phần Server → daemon chưa chạy (`systemctl is-active docker`) hoặc user chưa thuộc nhóm docker (`usermod -aG docker <user>` rồi đăng nhập lại) | ch.4, tr.40–41; ch.7, tr.89–90 |
| Engine: client → daemon (REST API) → containerd (quản lý vòng đời) → runc (tạo container bằng namespaces + cgroups rồi thoát) → shim làm tiến trình cha. Vì vậy restart daemon không giết container đang chạy. Chuẩn OCI gồm image spec và runtime spec | ch.5, tr.54–63 |
| Image = build-time (giống class, VM template), container = run-time. Image không chứa kernel; container dùng chung kernel host. KHÔNG xóa được image khi còn container dùng nó, kể cả container đã Exited | ch.6, tr.65–67, 84 |
| Registry → repository → image (tag). Official repo ở cấp cao nhất (`nginx`, `alpine`); repo cá nhân có namespace (`nigelpoulton/tu-demo:v2`); registry khác phải ghi tên miền (`gcr.io/...`). Không ghi tag thì lấy `latest`, nhưng `latest` không đảm bảo là bản mới nhất. Một image có thể có nhiều tag (cùng IMAGE ID) | ch.6, tr.68–73 |
| Mỗi dòng "Pull complete" là 1 layer; "Already exists" = layer dùng chung đã có. File ở layer trên che file cùng tên ở layer dưới; storage driver (overlay2…) hợp nhất các layer. Tag thay đổi được, digest (sha256 nội dung) thì bất biến: `docker image ls --digests`, `pull alpine@sha256:...` | ch.6, tr.73–82 |
| Container chạy chừng nào tiến trình chính (PID 1) còn chạy: `exit` khỏi bash PID 1 là container dừng; Ctrl-PQ tách ra mà không dừng; `exec -it ... bash` tạo bash MỚI nên `exit` từ đó không dừng container. Image tối giản có thể thiếu lệnh (ubuntu không có `ping`) | ch.7, tr.91–95 |
| `stop` → trạng thái Exited (0), dữ liệu trong container VẪN CÒN, `start` lại là thấy; chỉ mất khi `rm` (volume là cách lưu bền nên dùng). `stop` gửi SIGTERM tới PID 1, sau 10 giây mới SIGKILL; `rm -f` gửi thẳng SIGKILL, nên stop rồi mới rm. Exit code 137 = 128 + 9 (SIGKILL) | ch.7, tr.96–100 |
| `-d` và `-it` loại trừ nhau; `-p 80:8080` = host:container, `ls` hiện `0.0.0.0:80->8080/tcp`. Lệnh mặc định nằm trong `Cmd` của `image inspect`; ghi lệnh khi `run` sẽ ghi đè. Xóa hết: `docker container rm $(docker container ls -aq) -f` | ch.7, tr.100–106 |
| File phải tên đúng `Dockerfile`; dấu `.` cuối lệnh build là build context gửi cho daemon; `-f` chỉ định Dockerfile tên khác. Mọi Dockerfile bắt đầu bằng FROM. Tên lệnh không phân biệt hoa thường (quy ước viết hoa) | ch.8, tr.109–113, 123 |
| FROM, RUN, COPY tạo layer có dữ liệu; WORKDIR, ENV, EXPOSE, LABEL, ENTRYPOINT, CMD chỉ thêm metadata (0B, `#(nop)` trong `image history`). Ví dụ sách: 8 lệnh nhưng chỉ 4 layer. `image history` là lịch sử build, không phải danh sách layer (xem `RootFS.Layers` trong `image inspect`) | ch.6, tr.75; ch.8, tr.115–117 |
| Mỗi bước build: tạo container tạm → chạy lệnh → lưu thành layer → xóa container tạm. Mỗi RUN là 1 layer nên gộp bằng `&&` và `\`. Nên FROM image official và nhỏ để giảm bề mặt tấn công | ch.8, tr.117–118 |
| Multi-stage (Docker 17.05+): nhiều FROM trong 1 Dockerfile, mỗi FROM là 1 stage đánh số từ 0 và đặt tên bằng `AS`; `COPY --from=<stage>` chỉ lấy thứ cần cho production nên image cuối nhỏ (ví dụ 210MB so với 800MB+). Thay cho builder pattern cần 2 Dockerfile + script | ch.8, tr.118–123 |

Sách Docker Deep Dive không có chương Docker Compose và không nói kỹ về `.dockerignore` hay volume; phần đó vẫn học theo `llm_app` và slide tuần 9–10 khi có.
