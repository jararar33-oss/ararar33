/* 이전 캐시를 지우고 스스로 등록 해제하는 정리용 서비스 워커 */
self.addEventListener("install", (e) => {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
        await self.registration.unregister();
        const cs = await self.clients.matchAll({ type: "window" });
        cs.forEach((c) => c.navigate(c.url));
      } catch (_) {}
    })()
  );
});
