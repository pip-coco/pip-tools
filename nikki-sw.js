// ネタ帳マイク用の最小のサービスワーカー（アプリとしてインストールできるようにするため）
// オフラインでは最後に開いたページを出す
const CACHE = 'nikki-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.includes('/nikki.html')) return;
  // まずネットから取り、失敗したらキャッシュを返す
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('nikki.html', copy));
      return res;
    }).catch(() => caches.match('nikki.html'))
  );
});
