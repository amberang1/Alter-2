const CACHE = "alter2-shell-v15";
const SHELL = [
  "./",
  "./index.html",
  "./alter.css",
  "./alter.js",
  "./features.js",
  "./board.webp",
  "./guided.js",
  "./ai.js",
  "./character.js",
  "./writing.mjs",
  "./classic.html",
  "./garden.webp",
  "./identities.js",
  "./identity-app.js",
  "./manifest.webmanifest",
  "./icon.svg",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("alter2-shell-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (
    e.request.method !== "GET" ||
    u.origin !== self.location.origin ||
    u.pathname.includes("/api/") ||
    !u.pathname.startsWith(new URL(self.registration.scope).pathname)
  )
    return;
  e.respondWith(
    fetch(e.request)
      .then(async (r) => {
        if (r.ok) {
          const c = await caches.open(CACHE);
          await c.put(e.request, r.clone());
        }
        return r;
      })
      .catch(
        async () =>
          (await caches.match(e.request)) ||
          (e.request.mode === "navigate"
            ? await caches.match("./index.html")
            : null) ||
          Response.error(),
      ),
  );
});
