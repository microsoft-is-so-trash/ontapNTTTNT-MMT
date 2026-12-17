// Cache ứng dụng để web vẫn mở được khi mạng chập chờn (kể cả trong phòng thi/ký túc).
// Chiến lược: trả bản đã cache ngay, đồng thời tải bản mới về cho lần sau (stale-while-revalidate).
const CACHE = "ontap-v13";
const SHELL = [
  "./", "index.html", "css/style.css", "js/app.js", "js/ui.js", "js/store.js", "js/data.js", "js/question.js", "js/task.js", "js/terminal.js", "js/memory.js", "js/summary.js", "js/summary-extra.js",
  "js/viz/index.js", "js/viz/kit.js", "js/viz/git.js", "js/viz/linux.js", "js/viz/docker.js", "js/viz/backend.js",
  "data/topics.json", "data/tasks.json", "data/exams.json",
  "data/vi/topics.json",
  ...["git", "linux", "docker", "fastapi", "cicd", "cloud"].flatMap((t) => [`data/questions/${t}.json`, `data/vi/${t}.json`]),
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.includes("/api/")) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then((res) => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || fresh;
  }));
});
