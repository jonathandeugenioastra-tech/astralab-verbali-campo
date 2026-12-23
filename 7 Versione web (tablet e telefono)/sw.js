// versione precedente dismessa: questo service worker si rimuove da solo ed elimina solo le proprie copie offline
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('avc-') && !k.startsWith('avc-web-')) await caches.delete(k); await self.registration.unregister(); for (const c of await self.clients.matchAll()) c.navigate(c.url); })()));
