// RGBUILDER — service worker: visitas seguintes abrem na hora e os modelos 3D ficam guardados
const VERSION = '3.2.0-569f30a8';
const SHELL = ["./","assets/app-4NXTB5AT.js","assets/app-IEYRT3RM.css","assets/c-4KGXIDHT.js","assets/c-6ZE5BVVK.js","assets/c-C54XTVXX.js","assets/c-ED4TWHVB.js","assets/c-HUMYF4AE.js","assets/c-JCYS6LQE.js","assets/c-S22D5KZT.js","assets/c-SH4HNCV3.js","assets/c-VHNSBD2M.js","assets/f-orbitron-latin-600-normal-CEBIPJEJ.woff2","assets/f-orbitron-latin-700-normal-KZ2AIJN3.woff2","assets/f-orbitron-latin-800-normal-MGYRX63L.woff2","assets/f-orbitron-latin-900-normal-D5HPQ7OP.woff2","assets/f-rajdhani-devanagari-500-normal-QEEN55GE.woff2","assets/f-rajdhani-devanagari-600-normal-MKU2A57P.woff2","assets/f-rajdhani-devanagari-700-normal-BPMXHZDP.woff2","assets/f-rajdhani-latin-500-normal-ERHR3BX5.woff2","assets/f-rajdhani-latin-600-normal-SGUMCLKM.woff2","assets/f-rajdhani-latin-700-normal-AWXI7FC3.woff2","assets/f-rajdhani-latin-ext-500-normal-SNXFRNLT.woff2","assets/f-rajdhani-latin-ext-600-normal-I5AP3IBL.woff2","assets/f-rajdhani-latin-ext-700-normal-SVFSMQQG.woff2","assets/styles-91fcd838.css","logo.webp","logo-mark.webp","favicon-48.png","manifest.webmanifest"];
const CACHE = 'rgb-' + VERSION, MODELS = 'rgb-models-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rgb-') && k !== CACHE && k !== MODELS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  // página: rede primeiro (sempre a versão mais nova), cache se estiver offline
  if (req.mode === 'navigate') { e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./', cp)); return r; }).catch(() => caches.match('./'))); return; }
  // arquivos com hash, modelos 3D e decodificadores: cache primeiro (não mudam)
  if (/\/(assets|libs)\//.test(url.pathname) || /\.(webp|png|woff2)$/.test(url.pathname)) { e.respondWith(caches.match(req).then(h => h || fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }))); return; }
  if (/\/models3d\//.test(url.pathname)) { e.respondWith(caches.open(MODELS).then(c => c.match(req).then(h => h || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })))); return; }
});
