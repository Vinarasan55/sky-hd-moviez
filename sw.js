// SKY HD LinkZ Service Worker — v2

self.addEventListener("install", () => {
  // Don't call skipWaiting() here so the update toast waits for user tap
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (e) => {
  // Let API POST calls and cross-origin worker requests bypass SW directly
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.location.origin)
  ) {
    return;
  }

  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
