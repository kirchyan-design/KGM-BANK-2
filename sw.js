// Rede primeiro: sempre busca a versão nova do GitHub (ignorando cache do navegador e da internet); o cache só serve offline.
const CACHE = 'kgm-cache-v115';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const u = new URL(req.url);
  if (/\.(mp4|webm)$/i.test(u.pathname)) return; // vídeo (intro): o navegador cuida, com suporte a trechos (Range)
  u.searchParams.set('_sw', Date.now()); // endereço único a cada pedido: nunca vem do cache antigo
  e.respondWith(
    fetch(u.toString(), { cache: 'no-store' })
      .then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});