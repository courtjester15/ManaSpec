const BUILD = {"version":"daf61db4b334964c7177","assets":["assets/PriceHistory-M9jnXtq8.js","assets/images/apple-touch-icon.png","assets/images/favicon-192.png","assets/images/favicon-32.png","assets/images/favicon-512.png","assets/images/favicon.ico","assets/index-DCONBVe6.js","assets/index-pS67vj71.css","assets/manaspec-mark-C1H8lgsP.png","assets/sealed-catalog-dPJfWl6u.js"]};
/* global BUILD */
const scope = new URL(self.registration.scope);
const cachePrefix = `manaspec-shell:${scope.href}:`;
const cacheName = cachePrefix + BUILD.version;
const entry = new URL("index.html", scope).href;
const assets = new Set(BUILD.assets.map(path => new URL(path, scope).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([entry, ...assets].map(url => new Request(url, {
      cache: "reload", credentials: "omit",
    })));
    // An update waits for tabs using the previous shell to close.
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  // Hash routes share the same entry document.
  const documentUrl = request.mode === "navigate" ? request.url.split("#", 1)[0] : null;
  if (documentUrl === scope.href || documentUrl === entry) {
    // Online navigation can load an updated release or rollback.
    event.respondWith(fetch(request, { cache: "no-store", signal: AbortSignal.timeout(4000) }).catch(async error => {
      const cached = await (await caches.open(cacheName)).match(entry);
      if (cached) return cached;
      throw error;
    }));
  } else if (assets.has(request.url)) {
    event.respondWith((async () => {
      const cached = await (await caches.open(cacheName)).match(request);
      return cached || fetch(request);
    })());
  }
});
