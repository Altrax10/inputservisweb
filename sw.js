/* Hanya untuk notifikasi ServerLaporan (laporan.html). Sengaja tidak menyimpan halaman apa pun, jadi web selalu memuat versi terbaru. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  var n = String((e.notification.data || {}).buka || ''), aksi = e.action === 'status' ? 'status' : '';
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (a) {
    var lap = a.filter(function (c) { return /\/laporan\.html/.test(c.url); })[0];
    if (!lap) return self.clients.openWindow('laporan.html' + (n ? '#buka=' + n + (aksi ? '&status' : '') : ''));
    // laporan.html bisa berada di dalam tab index.html: beri tahu keduanya, lalu tampilkan jendelanya
    a.forEach(function (c) { c.postMessage({ ghuftha: 'klik-notif', buka: n, aksi: aksi }); });
    var atas = lap.frameType === 'nested' ? a.filter(function (c) { return c.frameType !== 'nested' && !/\/laporan\.html/.test(c.url); })[0] || lap : lap;
    return atas.focus();
  }));
});
