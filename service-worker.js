// 최소한의 서비스 워커입니다.
// Streamlit 앱 자체(iframe 안쪽)는 항상 인터넷 연결이 필요하지만,
// 이 껍데기 페이지(index.html, 아이콘 등)만 캐싱해서 "설치 가능한 앱" 조건을 충족시킵니다.

const CACHE_NAME = "study-hub-shell-v1";
const SHELL_FILES = [
  "index.html",
  "manifest.json",
  "config.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // 껍데기 파일만 캐시에서 우선 응답, 나머지(iframe 안의 Streamlit 요청)는 손대지 않음
  const url = new URL(event.request.url);
  const isShellFile = SHELL_FILES.some((f) => url.pathname.endsWith(f));
  if (isShellFile) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
  }
});
