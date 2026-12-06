/* Rescue The Girl - offline shell.
   Bump VERSION when index.html or the icons change; levels.json is fetched fresh
   and kept as a fallback so new rows appear without a version bump. */
var VERSION = 'rtg-v1';
var SHELL = ['./', './index.html', './manifest.webmanifest',
             './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    return c.addAll(SHELL).then(function(){ return c.add('./levels.json'); });
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // levels.json: network first, cache fallback, so a new ladder shows up when online
  if (url.pathname.endsWith('/levels.json')){
    e.respondWith(fetch(req).then(function(r){
      var copy = r.clone();
      caches.open(VERSION).then(function(c){ c.put('./levels.json', copy); });
      return r;
    }).catch(function(){
      return caches.match('./levels.json').then(function(r){ return r || Response.error(); });
    }));
    return;
  }

  // everything else: cache first, then network
  e.respondWith(caches.match(req, {ignoreSearch:true}).then(function(hit){
    return hit || fetch(req).then(function(r){
      if (r.ok && r.type === 'basic'){
        var copy = r.clone();
        caches.open(VERSION).then(function(c){ c.put(req, copy); });
      }
      return r;
    }).catch(function(){
      return caches.match('./index.html');
    });
  }));
});
