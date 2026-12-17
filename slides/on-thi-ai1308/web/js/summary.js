// Tóm tắt lý thuyết tiếng Việt cho từng chủ đề — chỉ lấy từ slide (week01, week02, week3, week4, week5, fastapi_llm, CI, CD, cloudcomputing, reverse_proxy_https).
// Mỗi mục: [tiêu đề, [ý chính...]]. Đoạn trong `...` hiển thị dạng code.
export const SUMMARY = {
  git: {
    src: "Slide week01 (Chapter 1) + week02 (Chapter 2)",
    sections: [
      ["Version control", [
        "Version control ghi lại thay đổi của file theo thời gian để quay lại phiên bản cũ.",
        "Local VCS (vd. RCS): chỉ lưu trên một máy. CVCS: một server trung tâm, dễ quản lý nhưng server hỏng là mất/không làm việc được. DVCS (Git): mỗi máy clone đủ toàn bộ lịch sử.",
        "Git lưu SNAPSHOT (ảnh chụp toàn bộ), không lưu khác biệt; file không đổi chỉ là liên kết tới bản cũ.",
        "Gần như mọi thao tác chạy cục bộ (làm offline được). Mọi thứ được kiểm tra bằng mã băm SHA-1 (40 ký tự hex) → toàn vẹn dữ liệu.",
      ]],
      ["Ba trạng thái, ba vùng", [
        "Trạng thái file: modified → staged → committed.",
        "Ba vùng: Working tree (đang sửa) → Staging area/index (`git add`) → Git directory/.git (`git commit`).",
        "Commit lấy nội dung file tại thời điểm `git add`; sửa tiếp sau add thì phải add lại.",
      ]],
      ["Cấu hình", [
        "Ba cấp: System (mọi user, /etc/gitconfig) < Global (user hiện tại, ~/.gitconfig) < Local (1 repo, .git/config). Local đè Global đè System.",
        "`git config user.name \"...\"` và `git config user.email ...` — không có `--global` = chỉ repo này.",
      ]],
      ["Tạo repo & ghi thay đổi", [
        "`git init` (thêm `-b main` để đặt tên nhánh), `git clone <url>` (tải toàn bộ lịch sử, tạo origin, checkout nhánh mặc định).",
        "`git status`, `git status -s` (cột trái = staging, cột phải = working tree; `??` chưa track, `A` mới add, `M` sửa).",
        "`.gitignore`: mẫu glob, `/` cuối = thư mục, `!` = ngoại lệ; chỉ áp dụng cho file CHƯA được track.",
        "`git diff` (working ↔ staging), `git diff --staged` (staging ↔ commit cuối).",
        "`git commit -m \"msg\"`; `git commit -a` tự stage file ĐÃ track (file mới vẫn phải add).",
        "`git rm f` (xoá + stage), `git rm --cached f` (bỏ track, giữ trên đĩa), `git mv a b` (đổi tên).",
        "`git log`, `--oneline`, `-p`, `--stat`, `--graph`, `-n`.",
      ]],
      ["Hoàn tác", [
        "`git commit --amend`: thay commit cuối bằng commit mới (sửa message/thêm file quên).",
        "`git reset HEAD f` (bỏ stage, giữ thay đổi trong working tree) — `git restore f` (quay về bản commit cuối, thay đổi chưa commit MẤT hẳn).",
      ]],
      ["Remote & tag", [
        "`git remote -v`, `git remote add <tên> <url>`, `git fetch` (chỉ tải về), `git push origin main`, `git remote show`, `git remote rename/remove`.",
        "Tag lightweight: `git tag v1`; annotated: `git tag -a v1 -m \"msg\"` (có người tạo, ngày, message).",
        "Tag không tự push: `git push origin v1` hoặc `git push origin --tags`.",
      ]],
      ["Nhánh (branch)", [
        "Commit lưu snapshot + con trỏ tới commit cha (commit đầu không có cha, merge commit có 2 cha).",
        "Nhánh chỉ là con trỏ di động tới một commit; HEAD trỏ tới nhánh đang đứng.",
        "`git branch x` (tạo, không chuyển), `git switch x` / `git checkout x` (chuyển), `git switch -c x` / `git checkout -b x` (tạo + chuyển).",
        "`git branch`, `-v` (commit cuối), `--merged` / `--no-merged`, `-d` (xoá, chặn nếu chưa merge), `-D` (ép xoá), `-m cũ mới` (đổi tên).",
      ]],
      ["Merge", [
        "Fast-forward: nhánh đích là tổ tiên trực tiếp → chỉ dời con trỏ, không tạo commit.",
        "Three-way merge: dùng 2 đầu nhánh + tổ tiên chung, tạo merge commit có 2 cha.",
        "Xung đột: sửa file (bỏ `<<<<<<<`, `=======`, `>>>>>>>`), `git add`, rồi `git commit`.",
      ]],
      ["Remote branch", [
        "Remote-tracking branch (`origin/main`) chỉ di chuyển khi fetch/pull/push. Tên `origin` không có gì đặc biệt.",
        "`git fetch` = tải về, không đổi working tree; `git pull` = fetch + merge.",
        "Tracking branch: `git checkout --track origin/x`, `git branch -u origin/x` (đổi upstream), `git branch -vv` (ahead/behind).",
        "Xoá nhánh remote: `git push origin --delete x`.",
      ]],
      ["Rebase", [
        "`git rebase main` (đứng ở nhánh topic): lấy các thay đổi, áp lại lên đầu main → lịch sử thẳng; sau đó merge fast-forward.",
        "Snapshot cuối giống merge, nhưng commit được tạo lại (SHA mới).",
        "`git rebase --onto master server client`: chỉ chuyển các commit của client không thuộc server.",
        "Quy tắc: KHÔNG rebase commit đã push/chia sẻ cho người khác.",
      ]],
    ],
  },
  linux: {
    src: "Slide week3 (Linux Command Line)",
    sections: [
      ["Shell", [
        "Shell nhận lệnh bàn phím và chuyển cho hệ điều hành; Linux thường dùng bash. Terminal emulator là cửa sổ để vào shell.",
        "Prompt `me@linuxbox:~$`: user, máy, thư mục hiện tại; kết thúc `#` = quyền root (superuser).",
        "Lịch sử: mũi tên Lên/Xuống, `Ctrl-r` tìm kiếm, lưu ở `~/.bash_history`. Thoát: `exit` hoặc `Ctrl-d`.",
      ]],
      ["Điều hướng", [
        "Một cây thư mục duy nhất, gốc `/`; ổ đĩa được mount vào cây (`df -h`).",
        "`pwd`, `cd`, `ls` (`-a` cả file ẩn và . .., `-A` không có . .., `-l` chi tiết).",
        "Đường dẫn tuyệt đối bắt đầu bằng `/`; tương đối tính từ thư mục hiện tại. `.` hiện tại, `..` cha, `~` home, `cd -` thư mục trước.",
      ]],
      ["Wildcard", [
        "`*` nhiều ký tự (kể cả rỗng), `?` đúng 1 ký tự, `[abc]` 1 ký tự trong tập, `[!abc]` không trong tập, `[[:upper:]]` lớp ký tự.",
        "File bắt đầu bằng `.` là ẩn, `*` không khớp chúng; `.[!.]*` khớp file ẩn nhưng loại . và ..",
      ]],
      ["Thao tác file", [
        "`mkdir` (`-p` tạo cả thư mục cha), `cp` (`-r` đệ quy, `-a` giữ thuộc tính, `-i` hỏi, `-u` chỉ bản mới hơn, `-v`), `mv` (đổi tên/di chuyển), `rm` (`-r`, `-f`).",
        "`mv dir1 dir2`: dir2 đã có → dir1 vào trong dir2; chưa có → đổi tên.",
        "Không có undelete: thử mẫu với `ls` trước khi `rm`.",
        "Hard link `ln f link`: cùng inode (`ls -li`), không qua filesystem khác, không trỏ thư mục. Symlink `ln -s target link`: file chứa đường dẫn, trỏ được thư mục, hỏng khi xoá target.",
      ]],
      ["Pipeline", [
        "`|` nối output lệnh trước vào input lệnh sau. Bộ lọc: `sort`, `uniq` (bỏ dòng trùng liền kề), `wc`, `grep`, `head`, `tail` (`-f` theo dõi), `tee` (ghi file và vẫn in ra).",
        "Ví dụ: `ls /bin | sort | uniq | wc -l`.",
      ]],
      ["Quyền", [
        "Mỗi file có owner và group; quyền cho owner, group, others. `id` xem uid/gid/nhóm.",
        "`ls -l`: ký tự đầu là loại (`-` file, `d` thư mục, `l` symlink), 9 ký tự sau là rwx của u/g/o.",
        "Trên thư mục: r = liệt kê, w = tạo/xoá/đổi tên (cần x), x = vào được (cd).",
        "`chmod` số: r=4, w=2, x=1 (vd. 755 = rwxr-xr-x, 600 = rw-------). Ký hiệu: `u/g/o/a` + `+ - =` (vd. `chmod u+x f`, `chmod go+rx,u+x f`).",
        "`umask` = các bit bị bỏ khỏi quyền mặc định: file 666 − 022 → 644; thư mục 777 − 022 → 755.",
      ]],
      ["Người dùng", [
        "`su -`: mở login shell của user khác, cần mật khẩu user đó. `sudo lệnh`: chạy 1 lệnh quyền cao, cần mật khẩu của mình; `sudo -l` xem quyền.",
        "`chown bob:users f`, `chown :admins f` (chỉ đổi group), `chgrp admins f` — cần quyền root.",
        "Thư mục chung: `groupadd music`, `usermod -a -G music janet`, `chown :music dir`, `chmod g+s dir` (file mới nhận group của thư mục).",
      ]],
      ["SSH", [
        "SSH đăng nhập/điều khiển máy từ xa an toàn: xác thực server và mã hoá toàn phiên. `ssh user@host`.",
        "Cặp khoá: private key giữ ở máy mình (không chia sẻ), public key đặt trên server. `ssh-keygen` tạo cặp khoá.",
        "`scp file user@host:/path/` chép 1 file; `rsync -av folder/ user@host:/path/` đồng bộ thư mục; `sftp` tương tác.",
        "Không kết nối được: thử `ping` (tới được, độ trễ) và `traceroute` (các chặng) trước khi nghi key/tường lửa.",
      ]],
    ],
  },
  docker: {
    src: "Slide week5 (Docker Fundamentals) + phần Registry trong CD",
    sections: [
      ["Docker là gì", [
        "Vấn đề: app chạy được trên máy này nhưng lỗi trên máy khác (khác thư viện, thiếu dependency, khác cấu hình, khác phiên bản runtime).",
        "Docker là nền tảng build, phân phối, chạy ứng dụng trong container: Dockerfile → Image → Container.",
        "Lợi ích: nhất quán, nhẹ hơn máy ảo, di động, lặp lại được, cô lập (dùng chung kernel host), mở rộng (nhiều container từ 1 image).",
      ]],
      ["Kiến trúc", [
        "Client gửi lệnh cho Docker daemon; daemon tạo và quản lý image, container, network, volume; registry (vd. Docker Hub) chứa image để pull.",
        "`docker run --rm hello-world`: tìm image local → pull nếu chưa có → tạo container → chạy process mặc định → in output → xoá container do `--rm`.",
      ]],
      ["Image", [
        "Image là gói BẤT BIẾN (app, runtime, thư viện, cấu hình, metadata), gồm các layer chỉ đọc dùng chung được.",
        "`nginx:alpine`: `nginx` là repository, `alpine` là tag. Một image tạo được nhiều container.",
        "Lệnh: `docker pull`, `docker images`, `docker image inspect`, `docker image history`.",
      ]],
      ["Container", [
        "Container là thực thể chạy của image: process cô lập, filesystem riêng, mạng riêng và một writable layer mỏng.",
        "Container sống khi process chính còn chạy; process thoát → container dừng.",
        "`docker run -it --name ubuntu-lab ubuntu:24.04 bash`, `docker ps -a`, `docker start -ai ubuntu-lab`, `docker stop`, `docker rm`, `docker logs`.",
        "`-d` chạy nền, `-p 8080:80` nối port host 8080 → port container 80, `--env-file .env` nạp biến môi trường.",
        "Xoá container thì image vẫn còn.",
      ]],
      ["Image vs Container", [
        "Image: khuôn mẫu, chỉ đọc, không tự chạy; vòng đời pull/build/tag/push/remove. Ví như class / bộ cài.",
        "Container: thực thể chạy, có writable layer, có trạng thái riêng; vòng đời create/start/stop/restart/remove. Ví như object / app đang chạy.",
      ]],
      ["Build & Docker Hub", [
        "`docker build -t chatbot-api:1.0 .` (dấu `.` = build context), `docker image ls chatbot-api`.",
        "`docker run --rm --name chatbot-api -p 8000:8000 --env-file .env chatbot-api:1.0`.",
        "`docker login`, `docker tag chatbot-api:1.0 user/chatbot-api:1.0`, `docker push user/chatbot-api:1.0`, `docker pull ...`.",
        "Image KHÔNG chứa `.env`: tạo `.env` trên máy chạy. Repo private phải login trước khi pull.",
      ]],
    ],
  },
  fastapi: {
    src: "Slide fastapi_llm (Buổi 3) + week4 (Chapter 4)",
    sections: [
      ["Client–Server & HTTP", [
        "Client gửi Request, Server xử lý và trả Response. Gói HTTP gồm Header (method, URL, status code, xác thực) và Body (thường JSON).",
        "Status code: 2xx thành công (200 OK), 4xx lỗi phía client (401 sai API key, 404 không tìm thấy), 5xx lỗi phía server (500 code crash).",
        "REST API tổ chức quanh tài nguyên; mỗi tài nguyên có endpoint (`/chat`, `/users`, `/health`) thao tác qua GET, POST…",
      ]],
      ["FastAPI", [
        "Hiệu năng cao (async), tự sinh tài liệu thử API tại `/docs` (Swagger UI).",
        "Endpoint = Request Model (vào) → Route (xử lý) → Response Model (ra).",
        "`class ChatRequest(BaseModel): message: str` — Pydantic tự kiểm tra dữ liệu vào; `@app.post(\"/chat\", response_model=ChatResponse)` chuẩn hoá dữ liệu ra.",
        "`APIRouter` gom nhóm endpoint. `Depends()`: FastAPI tự gọi hàm phụ thuộc và truyền kết quả vào endpoint (dependency injection).",
      ]],
      ["Uvicorn", [
        "Uvicorn là server ASGI chạy app FastAPI: `uvicorn app.main:app --reload --port 8000` (file app/main.py, biến app).",
        "Trong Docker phải có `--host 0.0.0.0` để truy cập từ ngoài container.",
      ]],
      ["Bí mật & .env", [
        "Không bao giờ hard-code API key: đẩy lên GitHub là lộ, người khác dùng hết hạn mức/mất tiền.",
        "Đặt khoá trong `.env` ở máy local, `.gitignore` chặn `.env` khỏi Git. Đọc bằng biến môi trường hoặc Pydantic `BaseSettings` (cấu hình có kiểu).",
      ]],
      ["Gọi LLM", [
        "FastAPI vừa là Server (với client) vừa là Client (với Gemini API).",
        "Lỗi: 401 sai API key (kiểm tra .env), Timeout (đặt thời gian chờ, retry), 429 Rate limit (chờ, giảm tần suất, đổi provider).",
        "Dự phòng: Gemini lỗi 5xx hoặc rate limit → đổi key và endpoint sang Groq.",
      ]],
      ["Kiểm thử endpoint", [
        "`curl -X POST http://localhost:8000/chat -H \"Content-Type: application/json\" -d '{\"message\": \"Xin chào\"}'`.",
        "Swagger UI: mở `/docs` → chọn endpoint → Try it out → Execute.",
      ]],
      ["PostgreSQL", [
        "App cần database để lưu dữ liệu bền vững (vd. lịch sử chat). PostgreSQL là CSDL quan hệ.",
        "`DATABASE_URL=postgresql://user:password@host:5432/dbname` — như một địa chỉ; để trong `.env`, không viết vào code.",
        "Bảng `messages` (id, role, content, thời gian…). CRUD: Create=INSERT, Read=SELECT, Update=UPDATE, Delete=DELETE.",
        "Nhiều bảng liên quan nhau nối bằng `JOIN` (khoá ngoại `REFERENCES`).",
        "App không gọi Postgres trực tiếp trong endpoint: có lớp kết nối (connection layer/pool) lo việc kết nối và chạy SQL.",
        "Thay đổi schema bằng migration (vd. Alembic) thay vì gõ CREATE TABLE tay mỗi lần.",
      ]],
    ],
  },
  cicd: {
    src: "Slide CI (Buổi 7) + CD (Buổi 9)",
    sections: [
      ["CI/CD", [
        "Làm tay: dễ quên chạy test, mỗi người một kiểu, lỗi phát hiện muộn.",
        "CI: tự động test và build mỗi khi code thay đổi. CD: tự động triển khai sau khi test và build đạt.",
        "Tự động hoá: bỏ lỗi thao tác tay, quy trình lặp lại được, phát hiện lỗi sớm.",
        "Continuous Delivery: lên Production cần bấm duyệt tay. Continuous Deployment: mọi commit qua test tự lên Production.",
      ]],
      ["GitHub Actions", [
        "Workflow chứa job, job chứa step (chạy lần lượt), tất cả chạy trên runner GitHub cấp; chạy xong runner bị xoá.",
        "Trigger: `push`, `pull_request` (test trước khi gộp).",
        "File đặt trong `.github/workflows/` (vd. `ci.yml`); một file = một quy trình.",
        "Ví dụ: `on: [push, pull_request]`, `runs-on: ubuntu-latest`, steps `actions/checkout@v4`, `actions/setup-python@v5`, `pip install -r requirements.txt`, `pytest`, `docker build -t chat-app .`.",
      ]],
      ["Test & đỏ/xanh", [
        "pytest chạy test Python; bắt đầu bằng test đơn giản như `/health` (không gọi LLM nên nhanh, ổn định): `TestClient(app)`, `assert response.status_code == 200`.",
        "Một test hỏng → step lỗi → job hỏng → workflow ĐỎ. Tất cả đạt → XANH. Có thể chặn gộp PR đang đỏ.",
        "Thêm step build image sau test để phát hiện Dockerfile hỏng.",
        "Sửa đỏ: tab Actions → lần chạy đỏ → job hỏng → step lỗi → đọc thông báo lỗi đầu tiên.",
      ]],
      ["GitHub Secrets", [
        "Không hard-code bí mật trong .yml/code, không `echo` secret ra log.",
        "Secrets mã hoá, chỉ giải mã vào RAM runner khi chạy; lỡ in ra log thì hiện `***` (masking).",
        "Cấp: Organization, Repository (dùng trong khoá), Environment (staging/production, có thể cần duyệt).",
        "Cần tạo: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `EC2_HOST`, `EC2_USERNAME`, `EC2_SSH_KEY`. Dùng: `${{ secrets.TEN }}`.",
      ]],
      ["Registry & build/push", [
        "Build trên runner rồi push lên registry (Docker Hub/ECR); EC2 chỉ pull về chạy (không build trên EC2 vì nặng, môi trường không đồng nhất).",
        "`docker/login-action@v3` (dùng Access Token thay mật khẩu), `docker/build-push-action@v5`.",
        "Tag `:latest` tiện nhưng khó rollback; tag `:<git-sha>` (github.sha) truy vết chính xác. Nên gán cả hai.",
      ]],
      ["Deploy qua SSH", [
        "Pipeline: push → CI test/build → push image → SSH vào EC2 → pull image mới → restart container.",
        "Runner giữ private key (nội dung file .pem trong `EC2_SSH_KEY`), EC2 giữ public key trong `~/.ssh/authorized_keys`.",
        "EC2 cần sẵn Docker + Compose plugin, user chạy docker không cần sudo (`usermod -aG docker ubuntu`), có docker-compose.yml.",
        "`appleboy/ssh-action`: `host`, `username`, `key`, `script` (lệnh chạy trên server).",
        "`.env` trên server: tạo tay 1 lần, hoặc ghi từ Secrets trong script ngay trước `docker compose up`.",
      ]],
      ["Kiểm tra & sự cố", [
        "Healthcheck: `curl -f http://HOST:8080/health || exit 1` → lỗi thì workflow đỏ ngay.",
        "`Permission denied (publickey)`: key sai/thiếu dòng BEGIN, IP EC2 đổi (không có Elastic IP), Security Group chặn port 22.",
        "Docker login failed: sai username hoặc dùng mật khẩu thật thay vì token. Container crash (exit 1/137): thiếu biến .env, xung đột port → xem `docker logs`.",
        "Best practice: không hard-code secret, build image 1 lần dùng cho test và deploy, dọn image rác, fail fast + healthcheck.",
      ]],
    ],
  },
  cloud: {
    src: "Slide cloudcomputing (Buổi 8) + reverse_proxy_https (Buổi 10)",
    sections: [
      ["Điện toán đám mây", [
        "Laptop chỉ chạy khi bật, không có địa chỉ công khai ổn định → cần máy chủ chạy liên tục, có Public IP.",
        "Cloud: thuê tài nguyên qua Internet — tạo máy trong vài phút, tăng/giảm khi cần, trả theo dùng, xoá khi xong.",
        "IaaS: thuê hạ tầng (máy chủ ảo), tự cài và quản lý phần mềm. EC2 là dịch vụ IaaS của AWS; mỗi máy ảo là một instance.",
      ]],
      ["Tạo EC2", [
        "Bước: chọn AMI (ảnh hệ điều hành, vd. Ubuntu) → chọn loại máy (ưu tiên Free Tier) → tạo key pair → khởi tạo.",
        "Key pair: AWS giữ public key trên instance, mình giữ private key (.pem) cẩn thận.",
        "`ssh -i my-key.pem ubuntu@<địa-chỉ-công-khai>`.",
      ]],
      ["Security Group", [
        "Bộ quy tắc tường lửa cho lưu lượng vào/ra instance; mặc định chặn phần lớn lưu lượng vào.",
        "Port 22 (SSH) chỉ mở cho IP của mình; 80 (HTTP) và 443 (HTTPS) mở cho mọi nơi (0.0.0.0/0).",
        "Tối thiểu quyền: chỉ mở port cần dùng, SSH chỉ My IP, xoá rule không dùng.",
      ]],
      ["Free Tier & triển khai", [
        "Chọn loại máy Free Tier; tắt hoặc xoá instance khi không dùng để tránh mất tiền.",
        "SSH vào, cài Docker + Compose, đưa code và docker-compose.yml lên, chạy `docker compose up -d`; bí mật qua `.env`.",
        "Mở đúng port trong Security Group rồi gọi endpoint qua địa chỉ công khai.",
      ]],
      ["Reverse proxy & HTTPS", [
        "Reverse proxy đứng trước app, nhận request từ Internet và chuyển vào app bên trong: định tuyến + lo mã hoá HTTPS (TLS termination), app chỉ cần HTTP.",
        "HTTPS = HTTP + mã hoá. Chứng chỉ chứng minh danh tính trang; Let's Encrypt cấp chứng chỉ miễn phí. Ổ khoá xanh = chứng chỉ hợp lệ, đang mã hoá.",
      ]],
      ["Caddy", [
        "Caddy là reverse proxy tự xin và tự gia hạn chứng chỉ Let's Encrypt.",
        "Caddyfile tối giản: `myapp.example.com { reverse_proxy localhost:8000 }` — dòng đầu là tên miền, bên trong là địa chỉ app.",
        "Sửa `/etc/caddy/Caddyfile` rồi `sudo systemctl reload caddy`.",
        "Luồng: Trình duyệt → (HTTPS 443) Caddy → (HTTP) app :8000.",
      ]],
      ["Tên miền", [
        "Let's Encrypt chỉ cấp cho tên miền, không cấp cho IP thuần → cần tên miền trỏ về IP instance.",
        "Bản ghi A trỏ tên miền tới IP; DNS trả IP cho trình duyệt.",
        "nip.io: ghép IP vào tên miền, không cần cấu hình (vd. `203.0.113.25.nip.io`). Tên miền riêng: thêm bản ghi A.",
        "Let's Encrypt xác minh bằng request tới tên miền qua port 80.",
      ]],
      ["Mở port & sửa lỗi", [
        "Chỉ mở 80 (cho Let's Encrypt xác minh) và 443 (người dùng HTTPS); KHÔNG mở port app (8000).",
        "Không cấp được chứng chỉ: port 80 đóng (mở port 80), tên miền trỏ sai (sửa bản ghi A/chuỗi nip.io), chạm rate limit (dùng tên miền con mới hoặc chờ).",
        "Đọc log: `sudo journalctl -u caddy -f`.",
      ]],
    ],
  },
};
