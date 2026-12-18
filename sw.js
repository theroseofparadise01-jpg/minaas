/* ═══ مِئناس — Service Worker ═══ */
const VERSION ='minaas-v11' ; 
const STATIC_CACHE = VERSION + '-static';
const DATA_CACHE = VERSION + '-data';
const AUDIO_CACHE = VERSION + '-audio';

const STATIC_ASSETS = [
  './',
  './index.html',
  './app.js',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

/* ── 1) التثبيت ── */
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(STATIC_CACHE).then(function (c) {
      return c.addAll(STATIC_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* ── 2) التنشيط (حذف الكاش القديم) ── */
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k.indexOf(VERSION) !== 0; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* ── 3) اعتراض الطلبات ── */
self.addEventListener('fetch', function (e) {
  var url = e.request.url;

  // أ) ملفات الموقع الأساسية ← Cache First
  if (url.indexOf(self.location.origin) === 0 && STATIC_ASSETS.some(function (a) {
    return url.indexOf(a.replace('./', '')) > -1;
  })) {
    e.respondWith(
      caches.match(e.request).then(function (r) {
        return r || fetch(e.request).then(function (resp) {
          var copy = resp.clone();
          caches.open(STATIC_CACHE).then(function (c) { c.put(e.request, copy); });
          return resp;
        });
      })
    );
    return;
  }

  // ب) القرآن والتفسير ← Network First + Cache Fallback
  if (url.indexOf('api.alquran.cloud') > -1) {
    e.respondWith(
      fetch(e.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(DATA_CACHE).then(function (c) { c.put(e.request, copy); });
        return resp;
      }).catch(function () {
        return caches.match(e.request).then(function (r) {
          return r || new Response('{"error":"offline"}', {
            headers: { 'Content-Type': 'application/json' }
          });
        });
      })
    );
    return;
  }

  // ج) المواقيت والتاريخ الهجري ← Network First + Cache Fallback
  if (url.indexOf('api.aladhan.com') > -1) {
    e.respondWith(
      fetch(e.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(DATA_CACHE).then(function (c) { c.put(e.request, copy); });
        return resp;
      }).catch(function () {
        return caches.match(e.request);
      })
    );
    return;
  }

  // د) الصوت (القرآن + الأذان) ← Cache First (لأنها كبيرة)
  if (url.indexOf('cdn.islamic.network') > -1 || url.indexOf('islamcan.com') > -1) {
    e.respondWith(
      caches.open(AUDIO_CACHE).then(function (c) {
        return c.match(e.request).then(function (r) {
          if (r) return r;
          return fetch(e.request).then(function (resp) {
            var copy = resp.clone();
            c.put(e.request, copy);
            return resp;
          });
        });
      })
    );
    return;
  }
});

/* ── 4) رسائل من التطبيق ── */
self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
