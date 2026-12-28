const base = self.registration.scope;
const prefix = 'phonics-offline:' + base;
const metadata = new URL('.offline-current', base).href;

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(base)) return;
  const url = new URL(request.url);
  if (url.searchParams.has('offline-download') || url.pathname.endsWith('/offline-manifest.json')) return;
  event.respondWith((async () => {
    const state = await (await caches.open(prefix)).match(metadata);
    if (!state) return fetch(request);
    const { cacheName } = await state.json();
    const cache = await caches.open(cacheName);
    const key = request.mode === 'navigate' && (url.pathname === new URL(base).pathname ||
      url.pathname === new URL('index.html', base).pathname) ? new URL('index.html', base).href : request.url;
    const cached = await cache.match(key);
    if (!cached) return fetch(request);
    const range = request.headers.get('range');
    if (!range) return cached;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    const body = await cached.arrayBuffer();
    const size = body.byteLength;
    const start = match?.[1] ? Number(match[1]) : Math.max(0, size - Number(match?.[2]));
    const end = match?.[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
    if (!match || (!match[1] && !match[2]) || start >= size || end < start) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    }
    return new Response(body.slice(start, end + 1), { status: 206, headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes',
    } });
  })());
});
