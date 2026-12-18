/* ═══ مِئناس — Service Worker ═══ */
const VERSION = 'minaas-v17';
const STATIC_CACHE = VERSION + '-static';
const DATA_CACHE = VERSION + '-data';
const AUDIO_CACHE = VERSION + '-audio';

const STATIC_ASSETS = [
  './',
  './index.html',
  './minaas2.js?v=16',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(STATIC_CACHE).then(function (c) {
      return Promise.allSettled(
        STATIC_ASSETS.map(function (u) {
          return fetch(u).then(function(r){ return c.put(u, r); });
        })
      );
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k.indexOf(VERSION) !== 0; })
        .map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var url = e.request.url;
  if (url.indexOf(self.location.origin) === 0 && STATIC_ASSETS.some(function (a) {
    return url.indexOf(a.replace('./', '')) > -1;
  })) {
    e.respondWith(
      fetch(e.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(STATIC_CACHE).then(function (c) { c.put(e.request, copy); });
        return resp;
      }).catch(function () { return caches.match(e.request); })
    );
    return;
  }
  if (url.indexOf('api.alquran.cloud') > -1 || url.indexOf('api.aladhan.com') > -1) {
    e.respondWith(
      fetch(e.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(DATA_CACHE).then(function (c) { c.put(e.request, copy); });
        return resp;
      }).catch(function () { return caches.match(e.request); })
    );
    return;
  }
  if (url.indexOf('mp3quran.net') > -1 || url.indexOf('everyayah.com') > -1 || url.indexOf('islamcan.com') > -1) {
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

self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
