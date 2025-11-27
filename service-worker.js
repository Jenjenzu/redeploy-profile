const CACHE_NAME = "my-portfolio-cache-v2"; 
const urlsToCache = [
  "/",                    
  "/index.html",
  "/style.css",
  "/script.js",
  "/manifest.json",      
  "/profile.jpg",         
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png"
];


self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("✅ Caching files...");
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting(); 
});


self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request).catch(() => {
          
          if (event.request.destination === "image") {
            return caches.match("/profile.jpg");
          }
        });
      })
  );
});


self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );
  self.clients.claim(); 
});
