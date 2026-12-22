const version = "danil-mountain-v6";
self.oninstall = (e) =>
  e.waitUntil(
    (async () => {
      const c = await caches.open(version);
      await c.addAll(
        [
          "./",
          "index.html",
          "core.js",
          "app.js",
          "sounds.js",
          "journey.js",
          "style.css",
          "ink.js",
          "desk.js",
          "cafe.js",
          "desk.css",
          "terrace.webp",
          "latin600.woff2",
          "latin800.woff2",
          "cyrillic600.woff2",
          "cyrillic800.woff2",
        ].map((u) => new Request(u, { cache: "reload" })),
      );
      await self.skipWaiting();
    })(),
  );
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith("danil-mountain-") && k !== version)
          await caches.delete(k);
      await self.clients.claim();
    })(),
  );
self.onmessage = (e) =>
  e.waitUntil(
    (async () => {
      let port = e.ports[0],
        count = 0,
        c = await caches.open(version);
      try {
        await Promise.all(
          e.data.map(async (path) => {
            if (!/^(a\/\w+\.mp3|music\.mp3|[1-4]\.(mp4|webp))$/.test(path))
              throw Error();
            if (!(await c.match(path))) {
              let r = await fetch(path, { cache: "reload" });
              if (!r.ok || !(await r.clone().blob()).size) throw Error();
              await c.put(path, r);
            }
            port.postMessage(++count);
          }),
        );
        port.postMessage("ready");
      } catch {
        port.postMessage("error");
        port.close();
      }
    })(),
  );
self.onfetch = (e) => {
  if (!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    (async () => {
      const c = await caches.open(version),
        r = await c.match(e.request, { ignoreSearch: true });
      if (!r) return fetch(e.request);
      const m = e.request.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
      if (!m) return r;
      const blob = await r.blob(),
        start = Number(m[1]),
        end = m[2] ? Math.min(+m[2], blob.size - 1) : blob.size - 1;
      if (start > end) return new Response(null, { status: 416 });
      return new Response(blob.slice(start, end + 1), {
        status: 206,
        headers: {
          "Content-Range": "bytes " + start + "-" + end + "/" + blob.size,
          "Content-Length": end - start + 1,
          "Content-Type": blob.type,
          "Accept-Ranges": "bytes",
        },
      });
    })(),
  );
};
