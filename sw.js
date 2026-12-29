/* =========================================================================
   CDIN — Service Worker (Modo Offline Completo + Revalidação Imediata)
   ========================================================================= */
const CACHE_NAME = 'cdin-offline-v2026-12-28u';

const PRECACHE_URLS = [
  "./",
  "./arena.html",
  "./aula-inaugural.html",
  "./como-usar.html",
  "./formulas.html",
  "./index.html",
  "./j/index.html",
  "./lab-dados.html",
  "./listas.html",
  "./pitch.html",
  "./pitch-trilhas.html",
  "./saiba-mais.html",
  "./simulado.html",
  "./votar.html",
  "./favicon.svg",
  "./manifest.json",
  "./assets/img/icon-192.png",
  "./assets/img/icon-512.png",
  "./assets/img/apple-touch-icon.png",
  "./assets/img/prof-pedro-ivo.png",
  "./assets/img/avatares/cachorro.jpg",
  "./assets/img/avatares/coelho.jpg",
  "./assets/img/avatares/coruja.jpg",
  "./assets/img/avatares/gato.jpg",
  "./assets/img/avatares/panda.jpg",
  "./assets/img/avatares/raposa.jpg",
  "./assets/img/avatares/sapo.jpg",
  "./assets/img/avatares/urso.jpg",
  "./assets/vendor/katex/katex.min.css",
  "./assets/vendor/katex/katex.min.js",
  "./assets/vendor/katex/auto-render.min.js",
  "./assets/vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "./assets/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./assets/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./assets/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "./assets/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./assets/css/cdin-arena.css",
  "./assets/css/cfis-extras.css",
  "./assets/css/cfis.css",
  "./assets/css/saiba-mais.css",
  "./modulos/m0-revisao.html",
  "./modulos/m1-cinematica-particulas.html",
  "./modulos/m10-momento-angular.html",
  "./modulos/m11-impulso-rotacao.html",
  "./modulos/m2-metodo-grafico.html",
  "./modulos/m3-momento-linear.html",
  "./modulos/m4-impulso-linear.html",
  "./modulos/m5-rotacao-particulas.html",
  "./modulos/m6-rotacao-corpos.html",
  "./modulos/m7-momento-inercia.html",
  "./modulos/m8-eixos-paralelos.html",
  "./modulos/m9-torque-rotacao.html",
  "./assets/js/cdin-arena.js",
  "./assets/js/cdin-avatares.js",
  "./assets/js/cdin-lab-engine.js",
  "./assets/js/cdin-lab-extras.js",
  "./dados/cdin-exdes.js",
  "./dados/cdin-bancadas-meta.js",
  "./dados/cdin-bancadas-saiba-mais.js",
  "./assets/js/cfis-bancada-atividades.js",
  "./assets/js/cfis-classroom.js",
  "./assets/js/cfis-core.js",
  "./assets/js/cfis-eleicao.js",
  "./assets/js/cfis-formulas.js",
  "./assets/js/cfis-guru.js",
  "./assets/js/cfis-listas.js",
  "./assets/js/cfis-modulo-pratica.js",
  "./assets/js/cfis-pitch.js",
  "./assets/js/cfis-pitch-trilhas.js",
  "./assets/js/cfis-progresso-ui.js",
  "./assets/js/cfis-qrcode.js",
  "./assets/js/cfis-simulado.js",
  "./assets/js/cfis-turmas.js",
  "./assets/js/lab-dados-app.js",
  "./assets/js/lab-dados-math.js",
  "./assets/js/lab-dados-plot.js",
  "./assets/js/m0-labs.js",
  "./assets/js/m1-labs.js",
  "./assets/js/m10-labs.js",
  "./assets/js/m11-labs.js",
  "./assets/js/m2-labs.js",
  "./assets/js/m3-labs.js",
  "./assets/js/m4-labs.js",
  "./assets/js/m5-labs.js",
  "./assets/js/m6-labs.js",
  "./assets/js/m7-labs.js",
  "./assets/js/m8-labs.js",
  "./assets/js/m9-labs.js",
  "./assets/js/saiba-mais.js",
  "./dados/bancada-atividades.js",
  "./dados/config-cfis.js",
  "./dados/estrutura-fisica.js",
  "./dados/indice-busca.js",
  "./dados/m0-questoes.js",
  "./dados/m1-questoes.js",
  "./dados/m10-questoes.js",
  "./dados/m11-questoes.js",
  "./dados/m2-questoes.js",
  "./dados/m3-questoes.js",
  "./dados/m4-questoes.js",
  "./dados/m5-questoes.js",
  "./dados/m6-questoes.js",
  "./dados/m7-questoes.js",
  "./dados/m8-questoes.js",
  "./dados/m9-questoes.js",
  "./dados/resgate-questoes.js",
  "./dados/saiba-mais/m0.js",
  "./dados/saiba-mais/m1.js",
  "./dados/saiba-mais/m10.js",
  "./dados/saiba-mais/m11.js",
  "./dados/saiba-mais/m2.js",
  "./dados/saiba-mais/m3.js",
  "./dados/saiba-mais/m4.js",
  "./dados/saiba-mais/m5.js",
  "./dados/saiba-mais/m6.js",
  "./dados/saiba-mais/m7.js",
  "./dados/saiba-mais/m8.js",
  "./dados/saiba-mais/m9.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE_URLS.map((u) =>
        cache.add(u).catch((err) => {
          console.warn('[CDIN SW] Falha no precache:', u, err && err.message ? err.message : err);
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('cdin-offline-') && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  const isStaticAsset = /\/assets\/(vendor|img)\/|\.svg$|\.png$|\.woff2?$|\.ttf$/i.test(url.pathname);
  if (isStaticAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: false }).then((cached) => cached || caches.match(req, { ignoreSearch: true }) || caches.match('./index.html')))
  );
});
