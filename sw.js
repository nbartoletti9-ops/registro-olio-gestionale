/* Pulizia: questo file sostituisce quello dell'app iPhone caricato per errore nel gestionale.
   Sui computer che l'avevano già scaricato cancella la copia salvata e si disattiva da solo. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
