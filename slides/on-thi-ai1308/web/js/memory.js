// Mẹo nhớ, bảng dễ nhầm và flashcard thuật ngữ cho từng chủ đề (bám slide + bảng "Chi tiết từ sách").
export const MEMORY = {
  git: {
    mnemonics: [
      "Ba vùng = W-S-R: Working tree → (add) → Staging → (commit) → Repository. Commit lấy nội dung ĐÚNG LÚC git add.",
      "Config: Local đè Global đè System. Đề nói 'for this repository only' → không có --global.",
      "commit -a chỉ 'a'p dụng cho file 'a'lready tracked. File mới vẫn phải git add.",
      "Nhánh là nhãn dán, không phải bản sao. git branch chỉ dán nhãn; switch -c vừa dán vừa nhảy sang.",
      "fetch = 'nhìn trộm' (chỉ dời origin/main); pull = fetch + merge.",
      "Script thi: merge xung đột → sửa file → git add → git commit --no-edit. Sau git merge thêm || true.",
    ],
    compare: [
      ["Xem khác biệt", "git diff", "git diff --staged (= --cached)", [["So sánh", "working tree ↔ staging", "staging ↔ HEAD"], ["Stage hết rồi thì", "rỗng", "hiện hết thay đổi"]]],
      ["Hoàn tác", "git restore --staged f (= reset HEAD f)", "git restore f", [["Tác dụng", "bỏ stage, giữ thay đổi", "ghi đè working tree từ staging"], ["Mất dữ liệu?", "Không", "Có, mất hẳn"]]],
      ["Xoá file", "git rm f", "git rm --cached f", [["Trên ổ đĩa", "xoá", "giữ"], ["Dùng khi", "bỏ file khỏi dự án", "lỡ commit file bí mật, thêm vào .gitignore"]]],
      ["Xoá nhánh", "git branch -d", "git branch -D", [["Nhánh chưa merge", "báo lỗi 'not fully merged'", "ép xoá"]]],
      ["Gộp nhánh", "merge", "rebase", [["Lịch sử", "giữ nguyên, có merge commit 2 parent", "thẳng, commit mới có SHA khác (C4')"], ["Snapshot cuối", "giống nhau", "giống nhau"], ["Lưu ý", "an toàn với nhánh đã push", "không rebase commit đã push"]]],
      ["Tag", "lightweight: git tag v1", "annotated: git tag -a v1 -m msg", [["Lưu", "chỉ con trỏ", "tagger, ngày, message"], ["Push", "không tự push: git push origin v1 / --tags", "như bên trái"]]],
    ],
    cards: [
      ["staging area", "Bản chụp sẽ vào commit kế tiếp (index)"], ["HEAD", "Con trỏ tới nhánh hiện tại"], ["detached HEAD", "HEAD trỏ thẳng commit (checkout tag/SHA)"],
      ["fast-forward", "Nhãn nhánh chỉ trượt tới, không tạo commit"], ["3-way merge", "Dùng 2 đầu nhánh + tổ tiên chung, tạo commit 2 parent"],
      ["remote-tracking branch", "origin/main: chỉ dời khi fetch/pull/push"], ["upstream", "Nhánh remote mà nhánh local theo dõi (-u, @{u})"],
      ["blob / tree / commit", "Nội dung file / tên file → object / snapshot + parent"], ["SHA-1", "Mã băm 40 ký tự hex"],
      ["git mv", "= mv + git rm + git add (đã stage)"], ["--amend", "Thay commit cuối bằng commit mới"], ["--onto", "rebase --onto master server client"],
    ],
  },
  linux: {
    mnemonics: [
      "chmod: r=4, w=2, x=1 — đọc theo thứ tự u-g-o. 754 = rwx r-x r--.",
      "umask: lấy 666 (file) hoặc 777 (thư mục) bỏ bit của umask. 022 → 644 / 755.",
      "Glob: * nhiều ký tự (không khớp file ẩn), ? đúng 1, [!ab] không phải a/b — PHÂN BIỆT HOA THƯỜNG.",
      "> là 'xoá rồi ghi', >> là 'ghi thêm'. Lỗi gộp: > out 2>&1 (thứ tự quan trọng).",
      "cd - = quay lại thư mục trước; cd = về home; .. = cha.",
      "Hard link = cùng inode (xoá gốc vẫn còn). Symlink = đường dẫn (xoá gốc → hỏng).",
      "su - cần mật khẩu NGƯỜI ĐÍCH; sudo cần mật khẩu CỦA MÌNH.",
    ],
    compare: [
      ["Liệt kê", "ls -a", "ls -A", [["Hiện file ẩn", "có", "có"], ["Hiện . và ..", "có", "không"]]],
      ["Liên kết", "ln f link (hard)", "ln -s f link (symbolic)", [["inode", "giống file gốc", "khác"], ["Xoá file gốc", "dữ liệu còn", "link hỏng"], ["Trỏ thư mục / qua FS khác", "không", "được"]]],
      ["Đổi danh tính", "su -", "sudo", [["Mật khẩu", "của user đích", "của chính mình"], ["Shell mới", "login shell", "không (chạy 1 lệnh)"], ["Cấu hình", "—", "/etc/sudoers"]]],
      ["Quyền trên thư mục", "r", "x", [["Cho phép", "liệt kê tên file", "cd vào, xem thông tin file"]]],
    ],
    cards: [
      ["pwd", "In thư mục hiện tại"], ["mkdir -p", "Tạo cả thư mục cha còn thiếu"], ["cp -r", "Sao chép đệ quy"], ["cp -i", "Hỏi trước khi ghi đè"],
      ["wc -l", "Đếm dòng"], ["uniq", "Bỏ dòng trùng LIỀN KỀ → cần sort trước"], ["tee", "Ghi file và vẫn đẩy tiếp vào pipe"],
      ["chmod g+s (2775)", "setgid: file mới nhận group của thư mục"], ["sticky bit", "/tmp: chỉ xoá được file của mình"],
      ["usermod -a -G", "Thêm nhóm phụ mà không mất nhóm cũ"], ["chown u:g", "Đổi owner và group"], ["ssh-keygen", "Tạo cặp khoá SSH"],
      ["authorized_keys", "Nơi server lưu public key"], ["known_hosts", "Nơi client lưu fingerprint server"], ["scp / rsync -av", "Chép file qua SSH"],
    ],
  },
  docker: {
    mnemonics: [
      "Dockerfile → Image → Container (Build → Share → Run).",
      "-p HOST:CONTAINER — 'Host trước, Hộp sau'. -p 8080:80: mở 8080 trên máy, vào cổng 80 trong container.",
      "Lệnh tạo layer có dữ liệu: FROM, RUN, COPY. Còn lại (WORKDIR, ENV, EXPOSE, CMD) là metadata 0B.",
      "Cache: COPY requirements.txt → RUN pip install → rồi mới COPY . . (đổi code không phải cài lại thư viện).",
      "stop ≠ rm: stop giữ writable layer; rm mới xoá. Xoá container không xoá image.",
      "Image không chứa .env → .dockerignore có .env; tạo .env trên máy chạy, dùng --env-file.",
    ],
    compare: [
      ["Image vs Container", "Image", "Container", [["Bản chất", "khuôn mẫu, chỉ đọc", "thực thể chạy, có writable layer"], ["Vòng đời", "pull, build, tag, push, rm", "create, start, stop, restart, rm"], ["Ví von", "class / bộ cài", "object / app đang chạy"]]],
      ["CMD vs ENTRYPOINT", "CMD", "ENTRYPOINT", [["Ghi lệnh sau docker run", "thay thế CMD", "thành tham số cho ENTRYPOINT"]]],
      ["COPY vs ADD", "COPY", "ADD", [["Chức năng", "chép file", "chép + giải nén tar, tải URL"], ["Khuyên dùng", "mặc định", "khi thật cần"]]],
      ["Lưu dữ liệu", "named volume", "bind mount", [["Ai quản", "Docker", "đường dẫn trên host"], ["Xoá container", "dữ liệu còn", "dữ liệu còn trên host"]]],
    ],
    cards: [
      ["docker ps -a", "Mọi container kể cả đã dừng"], ["--rm", "Tự xoá container khi thoát"], ["-d", "Chạy nền"], ["-it", "Tương tác + terminal"],
      ["start -ai", "Khởi động lại và gắn vào container"], ["image history", "Lịch sử build từng lệnh"], ["repository:tag", "nginx:alpine"],
      ["digest", "sha256 nội dung, bất biến"], ["multi-stage", "Nhiều FROM; COPY --from=build chỉ lấy thứ cần"], ["build context", "Dấu . cuối docker build"],
      ["--host 0.0.0.0", "Để truy cập được app từ ngoài container"], ["exit code 137", "128 + 9: bị SIGKILL"],
    ],
  },
  fastapi: {
    mnemonics: [
      "Status: 2xx xanh, 4xx lỗi client (401 key sai, 404, 422 dữ liệu sai), 5xx lỗi server.",
      "uvicorn MODULE:BIẾN — app/main.py có biến app → uvicorn app.main:app.",
      "Endpoint = Request model → Route → Response model.",
      "NOT NULL chỉ cấm NULL, vẫn nhận chuỗi rỗng ''.",
      "Buổi 4 chấm: CREATE TABLE messages (role, content); luu_tin_nhan có INSERT + commit(); doc_lich_su có SELECT.",
    ],
    compare: [
      ["Mã lỗi", "422", "401 / 429", [["Ý nghĩa", "dữ liệu gửi lên không qua Pydantic", "sai API key / vượt rate limit"], ["Ai gây", "client gửi sai kiểu", "khi gọi LLM"]]],
      ["Cấu hình", "load_dotenv + os.getenv", "BaseSettings", [["Kiểu dữ liệu", "chuỗi", "có kiểu, tự kiểm tra"]]],
      ["Server", "ASGI (uvicorn)", "WSGI", [["Bất đồng bộ", "có", "không"]]],
    ],
    cards: [
      ["@app.post(\"/chat\")", "Khai báo endpoint POST"], ["response_model", "Chuẩn hoá dữ liệu trả về"], ["BaseModel", "Kiểm tra dữ liệu vào"],
      ["APIRouter(prefix=...)", "Gom endpoint, cần include_router"], ["Depends(get_conn)", "FastAPI gọi hàm và tiêm kết quả"], ["/docs", "Swagger UI tự sinh"],
      ["DATABASE_URL", "postgresql://user:pass@host:5432/db"], ["connection pool", "Dùng lại kết nối"], ["$1 $2", "Tham số tách khỏi SQL, chống injection"],
      ["RETURNING id", "Trả id dòng vừa INSERT"], ["REFERENCES", "Khoá ngoại"], ["Alembic", "Migration schema có phiên bản"],
    ],
  },
  cicd: {
    mnemonics: [
      "W-J-S: Workflow chứa Job, Job chứa Step (chạy lần lượt), tất cả trên runner GitHub cấp rồi xoá.",
      "File workflow nằm ở .github/workflows/*.yml.",
      "script: của appleboy/ssh-action chạy Ở SERVER (EC2), không phải runner.",
      "Private key → secret EC2_SSH_KEY (runner dùng). Public key → ~/.ssh/authorized_keys trên EC2.",
      "Delivery = có nút duyệt tay; Deployment = tự động hết.",
      "Tag image: latest + ${{ github.sha }} để truy vết và rollback.",
      "CI không tự sửa lỗi; bẫy 'All the statements are correct'.",
    ],
    compare: [
      ["CD", "Continuous Delivery", "Continuous Deployment", [["Lên production", "cần duyệt tay", "tự động mọi commit qua test"]]],
      ["Tag image", ":latest", ":<git-sha>", [["Ưu", "tiện", "biết chính xác bản nào, rollback được"], ["Nhược", "không biết đang chạy bản nào", "phải ghi SHA"]]],
      ["Chạy ở đâu", "steps run:/uses:", "script: của ssh-action", [["Máy", "runner GitHub", "EC2 qua SSH"]]],
    ],
    cards: [
      ["runner", "Máy chạy workflow, GitHub cấp rồi xoá"], ["trigger", "push, pull_request"], ["actions/checkout@v4", "Tải code về runner"],
      ["actions/setup-python@v5", "Cài Python"], ["needs:", "Job chờ job khác xong"], ["masking", "Secret in ra log thành ***"],
      ["docker/login-action", "Đăng nhập registry bằng secrets"], ["docker/build-push-action", "Build và push 1 bước"], ["docker image prune -f", "Dọn image rác sau deploy"],
      ["curl -f … || exit 1", "Healthcheck làm workflow đỏ khi lỗi"], ["Permission denied (publickey)", "Key sai/thiếu, IP đổi, SG chặn 22"],
    ],
  },
  cloud: {
    mnemonics: [
      "Luồng HTTPS: B-C-A — Browser → Caddy → App.",
      "Security Group: 22 chỉ My IP; 80 và 443 cho 0.0.0.0/0; KHÔNG mở 8000.",
      "Let's Encrypt chỉ CẤP chứng chỉ, kiểm tra qua cổng 80, chỉ cấp cho tên miền (không cho IP).",
      "3 lỗi cấp chứng chỉ: cổng 80 đóng · tên miền trỏ sai · rate limit. Log: journalctl -u caddy -f.",
      "Caddyfile 2 dòng: tên miền { reverse_proxy localhost:8000 }.",
      "nip.io: 203.0.113.25.nip.io tự trỏ về IP đó.",
    ],
    compare: [
      ["Mô hình dịch vụ", "IaaS (EC2)", "PaaS / SaaS", [["Bạn quản", "OS trở lên", "PaaS: code; SaaS: chỉ dùng"]]],
      ["Lỗi truy cập", "timeout", "connection refused", [["Nguyên nhân hay gặp", "Security Group chặn", "không có tiến trình nghe cổng"]]],
    ],
    cards: [
      ["AMI", "Mẫu hệ điều hành để tạo instance"], ["key pair", ".pem tải 1 lần, chmod 400"], ["Security Group", "Firewall ảo của instance"],
      ["Elastic IP", "IP công khai cố định"], ["reverse proxy", "Đứng trước app, nhận request từ Internet"], ["TLS termination", "Proxy lo mã hoá, app chạy HTTP"],
      ["Let's Encrypt", "Tổ chức cấp chứng chỉ miễn phí"], ["A record", "Tên miền → IP"], ["systemctl reload caddy", "Áp dụng Caddyfile mới"],
      ["curl -v https://…", "Xem chứng chỉ và kết nối TLS"],
    ],
  },
};
