// Đồ hoạ FastAPI + PostgreSQL + CI/CD + EC2/Caddy.
import { h } from "../ui.js";
import { orderSteps, sortIntoZones } from "./kit.js";

function animate(nodes, failAt, msgEl, msgs) {
  nodes.forEach((n) => n.classList.remove("active", "fail", "okn"));
  nodes.forEach((n, i) => setTimeout(() => {
    if (failAt !== null && i > failAt) return;
    n.classList.add(i === failAt ? "fail" : "active");
    if (i > 0 && i - 1 !== failAt) nodes[i - 1].classList.replace("active", "okn");
    msgEl.textContent = msgs[i] || "";
  }, 450 * i));
}

function requestJourney(mount) {
  const names = ["Client (curl)", "Uvicorn (ASGI)", "Router /chat", "Pydantic ChatRequest", "Depends(get_conn)", "PostgreSQL", "response_model"];
  const nodes = names.map((n) => h("div", { class: "node" }, n));
  const msg = h("p", { class: "mono" });
  const cases = [
    ["Hợp lệ {\"message\":\"hi\"}", null, ["POST /chat", "Uvicorn nhận request", "Khớp prefix /chat", "Dữ liệu hợp lệ", "Lấy kết nối từ pool", "INSERT … RETURNING id", "200 {\"reply\": …}"]],
    ["Thiếu message {}", 3, ["POST /chat", "Uvicorn nhận request", "Khớp route", "422 Unprocessable Entity: field required"]],
    ["Sai URL /chats", 2, ["POST /chats", "Uvicorn nhận request", "404 Not Found"]],
    ["DB tắt", 5, ["POST /chat", "…", "…", "Hợp lệ", "Lấy kết nối…", "connection refused → 500"]],
    ["Bảng chưa tạo", 5, ["", "", "", "", "", "relation \"messages\" does not exist → 500"]],
  ];
  mount.append(h("div", { class: "row" }, ...cases.map(([label, fail, msgs]) => h("button", { class: "btn", onclick: () => animate(nodes, fail, msg, msgs) }, label))),
    h("div", { class: "flow", style: "margin-top:10px" }, ...nodes.flatMap((n, i) => (i ? [h("span", { class: "arrow" }, "→"), n] : [n]))), msg);
}

function notNull(mount) {
  const rows = [];
  const table = h("table", { class: "cmp" });
  const msg = h("p", {});
  const draw = () => table.replaceChildren(h("tr", {}, h("th", {}, "id"), h("th", {}, "name VARCHAR NOT NULL")),
    ...rows.map((r, i) => h("tr", {}, h("td", {}, i + 1), h("td", { class: "mono" }, r === "" ? "'' (chuỗi rỗng)" : r))));
  const ins = (label, val) => h("button", { class: "btn", onclick: () => {
    if (val === null) msg.textContent = 'ERROR: null value in column "name" violates not-null constraint';
    else { rows.push(val); msg.textContent = "INSERT 0 1"; draw(); }
  } }, label);
  mount.append(h("div", { class: "row" }, ins("VALUES ('Lan')", "Lan"), ins("VALUES ('')", ""), ins("VALUES (NULL)", null)), msg, table,
    h("p", { class: "muted" }, "MidTerm Q13: NOT NULL chỉ chặn NULL; chuỗi rỗng vẫn được chèn."));
  draw();
}

function ciHierarchy(mount) {
  sortIntoZones(mount, ["workflow", "job", "step"], [
    ["name: CI / on: push", "workflow"], ["jobs:", "workflow"], ["test:", "job"], ["runs-on: ubuntu-latest", "job"], ["needs: test", "job"],
    ["- uses: actions/checkout@v4", "step"], ["- run: pytest", "step"], ["- run: docker build -t chat-app .", "step"], ["with: python-version", "step", "thuộc step setup-python"],
  ], "workflow chứa job; job chạy trên 1 runner; step chạy lần lượt.");
}

function ciRun(mount) {
  const names = ["push", "runner được cấp", "checkout", "setup-python", "pip install", "pytest", "docker build"];
  const nodes = names.map((n) => h("div", { class: "node" }, n));
  const msg = h("p", { class: "mono" });
  mount.append(h("div", { class: "row" },
    h("button", { class: "btn", onclick: () => animate(nodes, null, msg, ["", "", "", "", "", "", "Run XANH ✓"]) }, "Test đạt"),
    h("button", { class: "btn", onclick: () => animate(nodes, 5, msg, ["", "", "", "", "", "assert 500 == 200 → job hỏng, docker build KHÔNG chạy, run ĐỎ"]) }, "Một test hỏng"),
    h("button", { class: "btn", onclick: () => animate(nodes, 4, msg, ["", "", "", "", "ERROR: No matching distribution → đọc log step pip install"]) }, "Sai requirements")),
    h("div", { class: "flow", style: "margin-top:10px" }, ...nodes.flatMap((n, i) => (i ? [h("span", { class: "arrow" }, "→"), n] : [n]))), msg);
}

function cdPipeline(mount) {
  orderSteps(mount, ["Developer git push lên main", "Runner: checkout + pytest", "docker/login-action (DOCKERHUB_TOKEN)", "docker/build-push-action: tag latest + github.sha",
    "appleboy/ssh-action: SSH vào EC2 bằng EC2_SSH_KEY", "Trên EC2: docker compose pull", "Trên EC2: docker compose up -d", "Trên EC2: docker image prune -f", "Runner: curl -f …/health || exit 1"],
    "Build trên runner, EC2 chỉ pull image. script: của ssh-action chạy trên EC2.");
}

function whereRuns(mount) {
  sortIntoZones(mount, ["GitHub runner", "EC2 (qua SSH)", "GitHub Secrets"], [
    ["pytest", "GitHub runner"], ["docker build/push", "GitHub runner", "build ở runner, không build trên EC2"], ["docker compose pull", "EC2 (qua SSH)", "nằm trong script:"],
    ["docker image prune -f", "EC2 (qua SSH)"], ["Private key (.pem)", "GitHub Secrets", "secret EC2_SSH_KEY, runner dùng để SSH"],
    ["DOCKERHUB_TOKEN", "GitHub Secrets"], ["Public key trong authorized_keys", "EC2 (qua SSH)"], ["File .env (cách 1)", "EC2 (qua SSH)", "tạo tay trên server"],
  ], "MidTerm Q11: script của appleboy/ssh-action chạy trên EC2.");
}

function securityGroup(mount) {
  const rules = { 22: "myip", 80: "any", 443: "any", 8000: "none" };
  const out = h("div");
  const sel = (port) => {
    const s = h("select", {}, h("option", { value: "none" }, "không mở"), h("option", { value: "myip" }, "My IP"), h("option", { value: "any" }, "0.0.0.0/0"));
    s.value = rules[port];
    s.addEventListener("change", () => { rules[port] = s.value; draw(); });
    return h("div", { class: "row" }, h("span", { class: "mono", style: "width:60px" }, port), s);
  };
  const draw = () => {
    const issues = [];
    if (rules[22] === "any") issues.push("22 mở cho cả Internet: dễ bị dò mật khẩu/khoá. Nên chỉ My IP.");
    if (rules[22] === "none") issues.push("22 đóng: bạn (và runner CD) không SSH được → Permission denied/timeout.");
    if (rules[80] !== "any") issues.push("80 đóng: Let's Encrypt không xác minh được → không cấp chứng chỉ.");
    if (rules[443] !== "any") issues.push("443 đóng: người dùng không vào được HTTPS.");
    if (rules[8000] !== "none") issues.push("8000 mở: lộ app trực tiếp, bỏ qua Caddy và HTTPS.");
    out.replaceChildren(h("div", { class: "flow", style: "margin-top:10px" },
      h("div", { class: `node ${rules[443] === "any" ? "okn" : "fail"}` }, "Người dùng → 443"), h("div", { class: `node ${rules[80] === "any" ? "okn" : "fail"}` }, "Let's Encrypt → 80"),
      h("div", { class: `node ${rules[22] === "myip" ? "okn" : "fail"}` }, "Bạn → 22"), h("div", { class: `node ${rules[8000] === "none" ? "okn" : "fail"}` }, "Kẻ lạ → 8000")),
      issues.length ? h("ul", {}, ...issues.map((i) => h("li", {}, i))) : h("p", { style: "color:var(--green)" }, "Đúng nguyên tắc tối thiểu quyền."));
  };
  mount.append(...[22, 80, 443, 8000].map(sel), out);
  draw();
}

function httpsFlow(mount) {
  const names = ["Trình duyệt", "DNS: A record / nip.io", "Security Group :443", "Caddy (TLS termination)", "App FastAPI :8000 (HTTP)"];
  const nodes = names.map((n) => h("div", { class: "node" }, n));
  const msg = h("p", { class: "mono" });
  mount.append(h("div", { class: "row" },
    h("button", { class: "btn", onclick: () => animate(nodes, null, msg, ["https://1.2.3.4.nip.io", "→ 1.2.3.4", "443 mở", "giải mã TLS, reverse_proxy localhost:8000", "Ổ khoá xanh ✓"]) }, "Mọi thứ đúng"),
    h("button", { class: "btn", onclick: () => animate(nodes, 3, msg, ["", "", "", "Không có chứng chỉ: cổng 80 đóng nên Let's Encrypt không xác minh được"]) }, "Cổng 80 đóng"),
    h("button", { class: "btn", onclick: () => animate(nodes, 1, msg, ["", "A record trỏ IP cũ (instance đã restart) → thử thách gửi sai chỗ"]) }, "Tên miền trỏ sai"),
    h("button", { class: "btn", onclick: () => animate(nodes, 4, msg, ["", "", "", "", "502: app không chạy hoặc sai cổng trong Caddyfile"]) }, "App chết")),
    h("div", { class: "flow", style: "margin-top:10px" }, ...nodes.flatMap((n, i) => (i ? [h("span", { class: "arrow" }, "→"), n] : [n]))), msg,
    h("pre", {}, "1.2.3.4.nip.io {\n    reverse_proxy localhost:8000\n}"));
}

function ec2Steps(mount) {
  orderSteps(mount, ["Chọn AMI (Ubuntu)", "Chọn instance type (Free Tier)", "Tạo/chọn key pair, tải .pem", "Cấu hình Security Group (22 My IP, 80, 443)", "Launch", "chmod 400 my-key.pem", "ssh -i my-key.pem ubuntu@<IP>", "Cài Docker, usermod -aG docker ubuntu", "Tạo .env trên server, docker compose up -d"],
    "Thứ tự tạo instance theo slide Buổi 8.");
}

export default [
  { topic: "fastapi", title: "Hành trình một request", lesson: "Bấm từng tình huống để thấy lỗi sinh ra ở tầng nào (422, 404, 500).", mount: requestJourney },
  { topic: "fastapi", title: "NOT NULL và chuỗi rỗng", lesson: "Chèn thử các giá trị vào bảng.", mount: notNull },
  { topic: "cicd", title: "workflow → job → step", lesson: "Kéo từng dòng YAML vào đúng cấp.", mount: ciHierarchy },
  { topic: "cicd", title: "Cơ chế đỏ / xanh", lesson: "Step hỏng → job hỏng → run đỏ; các step sau không chạy.", mount: ciRun },
  { topic: "cicd", title: "Xếp pipeline CD", lesson: "Từ git push tới healthcheck.", mount: cdPipeline },
  { topic: "cicd", title: "Chạy ở đâu? Khoá nằm ở đâu?", lesson: "Bẫy 'đảo vị trí' hay gặp trong đề.", mount: whereRuns },
  { topic: "cloud", title: "Security Group: bật tắt cổng", lesson: "Chọn nguồn cho từng cổng và xem hậu quả.", mount: securityGroup },
  { topic: "cloud", title: "Luồng HTTPS qua Caddy", lesson: "Browser → Caddy → App; xem 3 lỗi cấp chứng chỉ.", mount: httpsFlow },
  { topic: "cloud", title: "Các bước tạo EC2", lesson: "Kéo vào đúng thứ tự.", mount: ec2Steps },
];
