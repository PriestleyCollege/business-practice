/* Tiny service worker: lets the game install as an app and open offline.
   Network first (so updates to questions show straight away), cache as the fallback.
   Only touches files from this site. Calls to the server (different address) pass straight through. */
const CACHE = "pom-v2";
const CORE = ["./", "index.html", "css/style.css", "js/build.js", "js/config.js", "js/questions.js", "js/app.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(
    fetch(r.url, { cache: "no-cache" }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r.mode === "navigate" ? "./" : r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("./")))
  );
});
