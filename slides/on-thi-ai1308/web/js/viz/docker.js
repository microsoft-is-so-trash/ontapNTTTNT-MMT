// Đồ hoạ Docker: Dockerfile + layer/cache, vòng đời image/container, -p, multi-stage.
import { h } from "../ui.js";
import { orderSteps, sortIntoZones } from "./kit.js";

const LINES = [
  ["FROM python:3.12-slim", "base"], ["WORKDIR /app", "meta"], ["COPY requirements.txt .", "data"],
  ["RUN pip install -r requirements.txt", "data"], ["COPY . .", "data"], ["EXPOSE 8000", "meta"],
  ["CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\"]", "meta"],
];

function layerCache(mount) {
  let order = [0, 1, 4, 3, 2, 5, 6];
  const list = h("div");
  const result = h("div");
  let drag = null;
  const draw = () => {
    list.replaceChildren(...order.map((i, pos) => {
      const [text, kind] = LINES[i];
      const row = h("div", { class: "slot", draggable: "true" }, h("span", { class: "n" }, pos + 1), h("span", { class: "chip" }, text),
        h("span", { class: "muted", style: "font-size:12px" }, kind === "meta" ? "metadata (0B)" : kind === "base" ? "base image" : "tạo layer"));
      row.addEventListener("dragstart", () => (drag = pos));
      row.addEventListener("dragover", (e) => e.preventDefault());
      row.addEventListener("drop", () => { const next = [...order]; const [m] = next.splice(drag, 1); next.splice(pos, 0, m); order = next; draw(); });
      return row;
    }));
    // Mô phỏng: sửa main.py thì layer nào phải build lại.
    let broken = false;
    const steps = order.map((i) => {
      const [text, kind] = LINES[i];
      if (text === "COPY . .") broken = true;
      return { text, kind, rebuilt: broken && kind !== "meta" };
    });
    const pipAfterCode = steps.findIndex((s) => s.text.startsWith("RUN pip")) > steps.findIndex((s) => s.text === "COPY . .");
    result.replaceChildren(h("h4", {}, "Bạn vừa sửa main.py rồi build lại:"),
      ...steps.map((s) => h("div", { class: "mono", style: `color:${s.kind === "meta" ? "var(--muted)" : s.rebuilt ? "var(--red)" : "var(--green)"}` },
        `${s.rebuilt ? "BUILD LẠI " : s.kind === "meta" ? "metadata  " : "CACHED    "} ${s.text}`)),
      h("p", {}, pipAfterCode ? "Mỗi lần sửa code lại phải pip install lại từ đầu: chậm. Kéo COPY requirements.txt + RUN pip lên trước COPY . ." : "Tốt: đổi code chỉ phá cache từ COPY . . trở đi, lớp thư viện vẫn dùng lại."),
      h("p", { class: "muted" }, `Số layer có dữ liệu (không tính base): ${steps.filter((s) => s.kind === "data").length}`));
  };
  mount.append(h("p", { class: "muted" }, "Kéo các dòng để đổi thứ tự Dockerfile."), list, result);
  draw();
}

function lifecycle(mount) {
  let s = { image: false, containers: [] };
  let n = 0;
  const log = h("div", { class: "term" });
  const view = h("div");
  const say = (c, t, err) => log.prepend(h("div", { class: "in" }, `$ ${c}`), h("div", { class: err ? "err" : "" }, t));
  const btn = (label, fn) => h("button", { class: "btn", onclick: () => { fn(); draw(); } }, label);
  const draw = () => view.replaceChildren(h("div", { class: "flow" },
    h("div", { class: `node ${s.image ? "okn" : ""}` }, "IMAGE nginx:alpine", h("br"), h("small", {}, s.image ? "read-only layers" : "chưa có")),
    h("span", { class: "arrow" }, "→"),
    ...(s.containers.length ? s.containers.map((c) => h("div", { class: `node ${c.state === "Up" ? "active" : ""}` }, c.name, h("br"), h("small", {}, `${c.state} · writable layer`))) : [h("div", { class: "node" }, "(không có container)")])));
  const ctl = h("div", { class: "row", style: "margin:8px 0" },
    btn("docker pull nginx:alpine", () => { s = { ...s, image: true }; say("docker pull nginx:alpine", "Tải các layer về."); }),
    btn("docker run -d --name webN", () => { if (!s.image) say("docker run …", "Image chưa có: Docker tự pull trước."); s = { image: true, containers: [...s.containers, { name: `web${++n}`, state: "Up" }] }; say(`docker run -d --name web${n} nginx:alpine`, "Tạo container MỚI từ cùng một image."); }),
    btn("docker stop (cái đầu)", () => { const c = s.containers[0]; if (!c) return; s = { ...s, containers: s.containers.map((x, i) => (i ? x : { ...x, state: "Exited" })) }; say(`docker stop ${c.name}`, "SIGTERM → Exited. Writable layer VẪN CÒN, docker ps -a vẫn thấy."); }),
    btn("docker rm (cái đầu)", () => { const c = s.containers[0]; if (!c) return; if (c.state === "Up") return say(`docker rm ${c.name}`, "Error: container đang chạy, stop trước hoặc rm -f.", true); s = { ...s, containers: s.containers.slice(1) }; say(`docker rm ${c.name}`, "Xoá container và writable layer. Image vẫn còn."); }),
    btn("docker rmi nginx:alpine", () => { if (s.containers.length) return say("docker rmi nginx:alpine", "Error: image đang được container dùng (kể cả Exited).", true); s = { ...s, image: false }; say("docker rmi nginx:alpine", "Đã xoá image."); }));
  mount.append(ctl, view, log);
  draw();
}

function portMap(mount) {
  const host = h("input", { type: "text", value: "8080", style: "width:70px" });
  const cont = h("input", { type: "text", value: "80", style: "width:70px" });
  const out = h("div", { style: "margin-top:8px" });
  const draw = () => out.replaceChildren(h("div", { class: "flow" },
    h("div", { class: "node" }, "Trình duyệt", h("br"), h("small", {}, `localhost:${host.value}`)), h("span", { class: "arrow" }, "→"),
    h("div", { class: "node active" }, `HOST cổng ${host.value}`), h("span", { class: "arrow" }, "→"),
    h("div", { class: "node okn" }, `CONTAINER cổng ${cont.value}`, h("br"), h("small", {}, "app phải nghe 0.0.0.0"))),
    h("pre", {}, `docker run -d -p ${host.value}:${cont.value} nginx:alpine\n# ls hiện: 0.0.0.0:${host.value}->${cont.value}/tcp`));
  host.addEventListener("input", draw); cont.addEventListener("input", draw);
  mount.append(h("div", { class: "row" }, "-p", host, ":", cont), out);
  draw();
}

function multiStage(mount) {
  sortIntoZones(mount, ["Stage build (FROM … AS build)", "Image cuối (COPY --from=build)", "Không đưa vào image"], [
    ["requirements.txt", "Stage build (FROM … AS build)"], ["pip install --prefix=/install", "Stage build (FROM … AS build)"], ["trình biên dịch gcc", "Stage build (FROM … AS build)", "chỉ cần lúc build"],
    ["/install (thư viện đã cài)", "Image cuối (COPY --from=build)"], ["main.py", "Image cuối (COPY --from=build)"], ["CMD uvicorn …", "Image cuối (COPY --from=build)"],
    [".env", "Không đưa vào image", "bí mật: .dockerignore loại trừ, dùng --env-file"], [".git", "Không đưa vào image"], ["__pycache__/", "Không đưa vào image"],
  ], "Bộ chấm Buổi 5: ≥ 2 lệnh FROM, có COPY --from=, .dockerignore loại trừ .env.");
}

function pushFlow(mount) {
  orderSteps(mount, ["docker build -t chatbot-api:1.0 .", "docker login --username alice", "docker tag chatbot-api:1.0 alice/chatbot-api:1.0", "docker push alice/chatbot-api:1.0", "docker pull alice/chatbot-api:1.0 (máy khác)", "docker run --env-file .env -p 8000:8000 alice/chatbot-api:1.0"],
    "Image không chứa .env: tạo .env ở máy chạy (week5 tr.15).");
}

export default [
  { topic: "docker", title: "Dockerfile: thứ tự lệnh và cache", lesson: "FROM/RUN/COPY tạo layer; đặt COPY requirements.txt + RUN pip trước COPY . .", mount: layerCache },
  { topic: "docker", title: "Vòng đời image và container", lesson: "Một image → nhiều container; stop giữ dữ liệu; rm xoá container; không rmi được khi còn container.", mount: lifecycle },
  { topic: "docker", title: "Ánh xạ cổng -p HOST:CONTAINER", lesson: "Bên trái là máy host.", mount: portMap },
  { topic: "docker", title: "Multi-stage và .dockerignore", lesson: "Kéo từng thứ vào nơi nó thuộc về.", mount: multiStage },
  { topic: "docker", title: "Đưa image lên Docker Hub", lesson: "build → login → tag → push → pull → run.", mount: pushFlow },
];
