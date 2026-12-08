// 한 번 열어 두면 프린터 와이파이(인터넷 없음)에 붙어 있어도 페이지가 열리도록 파일을 저장해 둔다.
// 프레임이나 페이지를 고치면 VERSION 숫자를 올린다.
const VERSION = "gotgam-2026-v2";
const FILES = [
  "./", "index.html", "frames.js", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png",
  "frames/autumn-v.webp", "frames/autumn-h.webp", "frames/deokjang.webp", "frames/snow.webp",
  "frames/autumn-v_thumb.webp", "frames/autumn-h_thumb.webp", "frames/deokjang_thumb.webp", "frames/snow_thumb.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
