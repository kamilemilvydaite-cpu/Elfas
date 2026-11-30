// Elfo laiškai – service worker (gauna rytinius pranešimus)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {}); // viskas kraunama iš interneto

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (err) { d = { title: 'Elfo laiškas', body: e.data ? e.data.text() : '' }; }
  const darbai = [
    self.registration.showNotification(d.title || 'Elfo laiškas ✉️', {
      body: d.body || 'Elfas atsiuntė naują laišką!',
      icon: 'ikona-192.png',
      tag: 'elfo-laiskas',
      renotify: true,
      data: { url: self.registration.scope }
    })
  ];
  if ('setAppBadge' in self.navigator && d.liko) darbai.push(self.navigator.setAppBadge(d.liko).catch(() => {}));
  e.waitUntil(Promise.all(darbai));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const langai = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const l of langai) { if ('focus' in l) { l.navigate(e.notification.data.url); return l.focus(); } }
    return self.clients.openWindow(e.notification.data.url);
  })());
});
