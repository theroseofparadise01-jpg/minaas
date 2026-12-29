/* ═══ مِئناس — Service Worker مع الإشعارات ═══ */
const VERSION = 'minaas-v40';
const STATIC_CACHE = VERSION + '-static';

const STATIC_ASSETS = [
  './',
  './index.html',
  './minaas2.js?v=38',
  './styles.css',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(STATIC_CACHE).then(function(c){
      return Promise.all(
        STATIC_ASSETS.map(function(u){
          return fetch(u).then(function(r){ return c.put(u, r); });
        })
      );
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(k){ return k.indexOf(VERSION) !== 0; })
        .map(function(k){ return caches.delete(k); })
      );
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var url = e.request.url;
  if(url.indexOf(self.location.origin) === 0){
    e.respondWith(
      fetch(e.request).then(function(resp){
        var copy = resp.clone();
        caches.open(STATIC_CACHE).then(function(c){ c.put(e.request, copy); });
        return resp;
      }).catch(function(){ return caches.match(e.request); })
    );
    return;
  }
  e.respondWith(fetch(e.request));
});

self.addEventListener('message', function(e){
  if(e.data === 'SKIP_WAITING') self.skipWaiting();
});

/* ═══ عند الضغط على إشعار ═══ */
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(function(cls){
    if(cls.length>0){cls[0].focus();}
    else{clients.openWindow('./');}
  }));
});
