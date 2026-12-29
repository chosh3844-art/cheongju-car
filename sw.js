/* 하이트진로 청주공장 배차 앱 설치용 (내용은 저장하지 않고 매번 새로 불러옵니다) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { if (new URL(e.request.url).origin === self.location.origin) { e.respondWith(fetch(e.request)); } });

/* 앱을 꺼 두어도 오는 알림. 컴퓨터에서는 화면 오른쪽 아래에 올라오고, 누르거나 닫을 때까지 남아 있음 */
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) { }
  e.waitUntil(self.registration.showNotification(d.t || '청주공장 배차', {
    body: d.b || '새 소식이 있습니다. 앱을 열어 확인해 주세요.', icon: 'icon-192.png', badge: 'badge-96.png', lang: 'ko',
    tag: d.k || 'car', renotify: true, requireInteraction: true, vibrate: [300, 150, 300, 150, 500]
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(self.registration.scope) === 0 && l[i].focus) return l[i].focus();
    return self.clients.openWindow(self.registration.scope);
  }));
});
