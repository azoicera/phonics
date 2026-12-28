const base = new URL('./', import.meta.url);
const prefix = 'phonics-offline:' + base.href;
const metadata = new URL('.offline-current', base);

export async function offlinePackage() {
  const state = await (await caches.open(prefix)).match(metadata);
  return state ? state.json() : null;
}

export async function downloadOffline(voice, folder, onProgress) {
  await navigator.serviceWorker.register(new URL('sw.js', base));
  await navigator.serviceWorker.ready;
  const response = await fetch(new URL('offline-manifest.json', base), { cache: 'no-store' });
  if (!response.ok) throw Error('Offline manifest unavailable');
  const { version, files } = await response.json();
  const cacheName = prefix + ':' + version + ':' + voice;
  const target = await caches.open(cacheName);
  const selected = Object.keys(files).filter(path => {
    if (!path.startsWith('audio/')) return true;
    const clip = path.slice(6);
    return clip.startsWith(folder) && !clip.slice(folder.length).includes('/');
  });

  let done = 0;
  let index = 0;
  let failed = false;
  onProgress(done, selected.length);
  async function worker() {
    while (!failed && index < selected.length) {
      const path = selected[index++];
      const key = new URL(path, base);
      try {
        if (!(await target.match(key))) {
          const url = new URL(key);
          url.searchParams.set('offline-download', version);
          const asset = await fetch(url, { cache: 'no-store' });
          if (asset.status !== 200 || (await asset.clone().arrayBuffer()).byteLength !== files[path]) {
            throw Error('Incomplete offline asset: ' + path);
          }
          await target.put(key, asset);
        }
        onProgress(++done, selected.length);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  }
  const results = await Promise.allSettled(Array.from({ length: 8 }, worker));
  const failure = results.find(result => result.status === 'rejected');
  if (failure) throw failure.reason;
  const state = { voice, cacheName };
  await (await caches.open(prefix)).put(metadata, Response.json(state));
  await Promise.all((await caches.keys())
    .filter(name => name.startsWith(prefix + ':') && name !== cacheName)
    .map(name => caches.delete(name)));
  return state;
}
