// Tryb offline. Wersja musi rosnąć przy każdej zmianie plików w app/.
const C = 'kalistenika-1.5.5';
const INFO = {"v": "1.5.5", "pl": "Filmik na start bez pełnej wersji, powtórzenie hasła przy zakładaniu konta i kod z e-maila ważny 24 godziny.", "en": "Clip at start-up without the full version, password confirmation at sign-up, and an email code valid for 24 hours."}; // to samo co w version.json, pokazywane w oknie aktualizacji
const F = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'prices.js', 'guard.js', 'license.js', 'data.js', 'ex-i18n.js', 'i18n.js', 'crypto.js', 'stage.js', 'poses.js', 'model.js', 'vendor/three.module.min.js', 'vendor/three.core.min.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', ...['', '-condensed'].flatMap(c => ['latin', 'latin-ext', 'cyrillic'].map(s => `fonts/sofia-sans${c}-${s}-wght-normal.woff2`))];
// Nowa wersja pobiera się w tle do osobnej pamięci, ale działa dopiero po potwierdzeniu przez użytkownika ('GO').
const CFG = 'kalistenika-cfg', cur = async () => (await (await caches.open(CFG)).match('v'))?.text();
const use = async () => { await (await caches.open(CFG)).put('v', new Response(C)); for (const k of await caches.keys()) if (k.startsWith('kalistenika-') && k !== C && k !== CFG) await caches.delete(k) };
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => { const v = await cur(); if (!v || !await caches.has(v)) await use(); await self.clients.claim() })()));
self.addEventListener('message', e => { const p = e.ports[0]; if (p) e.waitUntil((async () => { if (e.data === 'GO') await use(); p.postMessage(await cur() !== C && INFO) })()) });
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith((async () => { const v = await cur(), c = await caches.open(v || C); return await c.match(e.request, { ignoreSearch: true }) || fetch(e.request) })()) });
