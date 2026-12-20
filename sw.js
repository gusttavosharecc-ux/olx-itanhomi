// Service worker do OLX Itanhomi: deixa o site instalável como aplicativo
// e guarda uma cópia dos arquivos principais para abrir rápido.
const CACHE = "olx-itanhomi-v1";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icone-192.png",
  "./icone-512.png",
  "./lacos.jpg",
  "./lanche.jpg",
  "./sorvete.jpg",
  "./classificados.jpg"
];

self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(c => c !== CACHE).map(c => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", evento => {
  // Rede primeiro (conteúdo sempre atualizado); se estiver sem internet, usa a cópia guardada.
  evento.respondWith(
    fetch(evento.request)
      .then(resposta => {
        const copia = resposta.clone();
        caches.open(CACHE).then(cache => cache.put(evento.request, copia));
        return resposta;
      })
      .catch(() => caches.match(evento.request))
  );
});
