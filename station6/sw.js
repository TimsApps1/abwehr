// Station 6 ohne Netz: Beide Seiten liegen nach dem ersten Besuch auf dem Gerät.
// Mit Netz kommt immer die neueste Fassung. Antwortet das WLAN nicht innerhalb von drei Sekunden, springt die gespeicherte ein.
const V = 'station6-202612250120', DATEIEN = ['index.html', 'lehrer.html', 'manifest.webmanifest', 'lehrer.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-l-180.png', 'icon-l-192.png', 'icon-l-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('station6-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), heim = new URL('./', self.registration.scope); if (e.request.method !== 'GET' || u.origin !== heim.origin || !u.pathname.startsWith(heim.pathname)) return;
  let d = u.pathname.slice(heim.pathname.length); if (d === '') d = 'index.html'; if (!DATEIEN.includes(d)) return;
  e.respondWith((async () => {
    const c = await caches.open(V), alt = () => c.match(d); if (/\.png$/.test(d)) return (await alt()) || fetch(e.request);
    try { const r = await Promise.race([fetch(d, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(() => no(new Error('langsam')), 3000))]); if (r.ok) { c.put(d, r.clone()); return r; } return (await alt()) || r; } catch (x) { return (await alt()) || Response.error(); }
  })());
});
