self.addEventListener('install', e => {
  e.waitUntil(caches.open('liferpg-v1').then(cache => cache.addAll([
    './','./index.html','./app.jsx','./manifest.json'
  ])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});
