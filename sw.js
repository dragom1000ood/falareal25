/* ============================================================
   Falaut — Service Worker  (v16.12.0)
   ============================================================

   ÚNICA COISA QUE VOCÊ PRECISA MEXER A CADA DEPLOY:
   a constante CACHE_VERSION logo abaixo. Incremente junto com
   a versão do rodapé do site.

   Estratégias
   -----------
   • Navegação (HTML): network-first com timeout de 4s.
     Sempre tenta a versão nova; se a rede falhar ou demorar,
     usa a última versão em cache; se não houver nada em cache,
     mostra /offline.html.
   • Assets do mesmo domínio (ícones, imagens, css, js, pdf):
     stale-while-revalidate — aparece instantâneo e atualiza
     em segundo plano.
   • NÃO intercepta: qualquer método != GET, qualquer domínio
     externo (Supabase, Stripe, Formspree, Google Fonts) e
     qualquer URL que contenha /api/.

   Atualização
   -----------
   Este SW NÃO chama skipWaiting sozinho. Quando uma versão nova
   é instalada, ela fica em "waiting" e o pwa.js mostra o aviso
   "Nova versão disponível". Só quando o usuário toca em
   "Atualizar" é que o SW novo assume. Isso evita trocar o código
   embaixo do usuário no meio de um exercício.
   ============================================================ */

const CACHE_VERSION = 'falaut-v16.12.0';
const OFFLINE_URL   = '/offline.html';
const NAV_TIMEOUT   = 4000;

// Sem estes o app não abre offline: se um falhar, a versão nova NÃO instala
// e a antiga continua valendo (o navegador tenta de novo sozinho).
const ESSENCIAL = [
  '/index.html',
  '/offline.html',
  '/pwa.js',
  '/falaut-supabase.js',
  '/falaut-fontes.css'
];
// Estes são baixados junto, mas se um faltar o resto continua.
const EXTRA = [
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/favicon-32.png',
  '/mascote.webp',
  '/falaut-topo.webp?v=16.12.0',
  '/falaut-rosto.webp?v=16.12.0',
  '/falaut-oi.webp?v=16.12.0',
  '/mini-parabens.webp?v=16.12.0',
  '/mini-livro.webp?v=16.12.0',
  '/domine-idiomas-aprenda-com-wagnerakr.pdf',
  '/termos.html',
  '/privacidade.html',
  '/impressum.html',
  '/reembolso.html'
];

/* ---------- install ---------- */
self.addEventListener('install', (event) => {
  const novo = (url) => new Request(url, { cache: 'reload' });
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await cache.addAll(ESSENCIAL.map(novo));
      await Promise.all(EXTRA.map((url) => cache.add(novo(url)).catch(() => null)));
    })
  );
  // sem skipWaiting aqui — quem decide é o usuário (ver pwa.js)
});

/* ---------- activate ---------- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      );
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }
      await self.clients.claim();
    })()
  );
});

/* ---------- mensagem vinda da página ---------- */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'GET_VERSION') {
    event.source && event.source.postMessage({ type: 'VERSION', value: CACHE_VERSION });
  }
});

/* ---------- helpers ---------- */
function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error('timeout')), ms)
  );
}

async function handleNavigate(event) {
  const cache = await caches.open(CACHE_VERSION);
  // v16.6.0: cada página é guardada no seu próprio endereço. Antes, abrir
  // /termos.html gravava os Termos por cima do app, e offline abria a página errada.
  const path = new URL(event.request.url).pathname;
  const chave = path === '/' ? '/index.html' : path;
  try {
    const preload = event.preloadResponse ? await event.preloadResponse : null;
    const res = preload || (await Promise.race([fetch(event.request), timeout(NAV_TIMEOUT)]));
    if (res && res.ok && !res.redirected) event.waitUntil(cache.put(chave, res.clone()));
    return res;
  } catch (e) {
    return (
      (await cache.match(chave)) ||
      (chave === '/index.html' ? null : await cache.match(OFFLINE_URL)) ||
      (await cache.match(OFFLINE_URL)) ||
      new Response('Offline', { status: 503, statusText: 'Offline' })
    );
  }
}

async function handleAsset(request) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        cache.put(request, res.clone());
      }
      return res;
    })
    .catch(() => null);
  return cached || (await network) ||
    // sem rede: aceita o mesmo arquivo com outro ?v=
    (await cache.match(request, { ignoreSearch: true })) || new Response('', { status: 504 });
}

/* ---------- fetch ---------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // Stripe, Supabase, fonts...
  if (url.pathname.startsWith('/api/')) return;
  // v16.0.1: áudio/vídeo passam direto pela rede. O Safari pede o mp3 em pedaços
  // (cabeçalho Range) e, quando o SW respondia, o áudio não tocava no iPhone.
  if (req.headers.has('range') || req.destination === 'audio' || req.destination === 'video' ||
      /\.(mp3|m4a|wav|ogg|aac|mp4|webm)$/i.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    event.respondWith(handleNavigate(event));
    return;
  }
  event.respondWith(handleAsset(req));
});

/* ---------- v13.2.0: lembrete diário (Web Push) ----------
   O servidor (/api/push-cron) manda um JSON criptografado:
   { title, body, url, tag }. Se vier vazio, mostra o texto padrão. */
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {
    data = { body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'Falaut 🔥';
  const options = {
    body: data.body || 'Ainda dá tempo de treinar hoje e manter sua sequência!',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: data.tag || 'falaut-daily',
    renotify: true,
    data: { url: data.url || '/#experimente' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || '/', self.location.origin).href;
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const c of all) {
        if (new URL(c.url).origin === self.location.origin) {
          await c.focus();
          if ('navigate' in c) { try { await c.navigate(target); } catch (e) {} }
          return;
        }
      }
      await self.clients.openWindow(target);
    })()
  );
});

/* se o navegador trocar a inscrição sozinho, avisa o servidor */
self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const sub = event.newSubscription ||
          (event.oldSubscription && await self.registration.pushManager.subscribe(event.oldSubscription.options));
        if (!sub) return;
        await fetch('/api/push-subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'resubscribe',
            oldEndpoint: event.oldSubscription ? event.oldSubscription.endpoint : null,
            subscription: sub.toJSON()
          })
        });
      } catch (e) {}
    })()
  );
});
