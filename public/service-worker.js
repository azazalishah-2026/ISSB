const CACHE_NAME = "issb-master-shell-v1";
const SHELL_PAGES = ["/", "/offline-study", "/knowledge", "/learn", "/courses", "/current-affairs"];
const PRIVATE_PREFIXES = ["/api/", "/auth/", "/account", "/admin", "/progress", "/plan", "/piq", "/feedback", "/login"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(SHELL_PAGES.map(async (path) => {
      try {
        const response = await fetch(path, { cache: "reload", credentials: "same-origin" });
        if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
          await cache.put(path, response);
        }
      } catch {
        // One optional page failing must not prevent installation of the shell.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("issb-master-shell-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.search) return;
  if (PRIVATE_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) return;

  if (request.mode === "navigate") {
    if (!SHELL_PAGES.includes(url.pathname)) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
          await cache.put(url.pathname, response.clone());
        }
        return response;
      } catch {
        const cached = await cache.match(url.pathname);
        if (cached) return cached;
        const shell = await cache.match("/");
        if (shell) return shell;
        return new Response("Connect to the internet once to prepare the offline study library.", {
          status: 503,
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      }
    })());
    return;
  }

  if (["script", "style", "font", "image"].includes(request.destination)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      const network = fetch(request).then((response) => {
        if (response.ok && response.type === "basic") void cache.put(request, response.clone());
        return response;
      });
      if (cached) {
        void network.catch(() => undefined);
        return cached;
      }
      try {
        return await network;
      } catch {
        return new Response("", { status: 504, statusText: "Offline asset unavailable" });
      }
    })());
  }
});
