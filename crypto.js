// Sejf danych: AES-256-GCM (Web Crypto). Dane nigdy nie opuszczają urządzenia.
// Bez PIN-u: klucz losowy, nieeksportowalny, w IndexedDB. Z PIN-em: klucz wyprowadzany z PIN-u (PBKDF2-HMAC-SHA-256, 600 000 iteracji) i nigdzie niezapisywany.
const ITER = 600000, AAD = new TextEncoder().encode('kalistenika/v1'), enc = new TextEncoder(), dec = new TextDecoder();
const rnd = n => crypto.getRandomValues(new Uint8Array(n));
const b64 = u => { let s = ''; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s) }, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
let db = null, mem = {}, key = null, salt = null; export let persistent = true;
const open = () => new Promise((ok, no) => { const r = indexedDB.open('kalistenika', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(Error('blocked')) });
const tx = (mode, f) => new Promise((ok, no) => { const t = db.transaction('kv', mode), r = f(t.objectStore('kv')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error) });
const get = k => db ? tx('readonly', s => s.get(k)) : Promise.resolve(mem[k]);
const put = o => { if (!db) { Object.assign(mem, o); return Promise.resolve() } return tx('readwrite', s => { for (const k in o) o[k] === undefined ? s.delete(k) : s.put(o[k], k) }) };
async function derive(pass, slt, it = ITER) {
  const b = await crypto.subtle.importKey('raw', enc.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: slt, iterations: it }, b, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const seal = async (k, o) => { const iv = rnd(12); return { iv, ct: await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: AAD }, k, enc.encode(JSON.stringify(o))) } };
const unseal = async (k, b) => JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.iv, additionalData: AAD }, k, b.ct)));

export async function boot() { // → {locked} albo {data}
  try { db = await open() } catch { persistent = false }
  const meta = await get('meta');
  if (meta?.salt) { salt = meta.salt; return { locked: true } }
  key = meta?.key; if (!key) { key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); await put({ meta: { key } }) }
  const d = await get('data'); return { data: d ? await unseal(key, d) : null };
}
export async function wait() { return Math.max(0, ((await get('try'))?.until || 0) - Date.now()) }
export async function unlock(pin) { // rosnące opóźnienie po błędnych próbach
  if (await wait()) return null; const k = await derive(pin, salt), d = await get('data');
  try { const o = await unseal(k, d); key = k; await put({ try: undefined }); return o } catch { const n = ((await get('try'))?.n || 0) + 1; await put({ try: { n, until: n < 4 ? 0 : Date.now() + Math.min(3600, 15 * 2 ** (n - 4)) * 1000 } }); return null }
}
export const isPin = () => !!salt;
export async function setPin(pin, state) { // nowy klucz i ponowne zaszyfrowanie całości w jednej transakcji
  let k, meta, s2 = null; if (pin) { s2 = rnd(16); k = await derive(pin, s2); meta = { salt: s2 } } else { k = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); meta = { key: k } }
  await chain; const data = await seal(k, state); await put({ meta, data, try: undefined }); key = k; salt = s2;
}
export function forget() { key = null }
let chain = Promise.resolve();
export function save(state) { const snap = structuredClone(state); return chain = chain.catch(() => 0).then(async () => { if (key) await put({ data: await seal(key, snap) }) }) }
export async function wipe() { if (db) await tx('readwrite', s => s.clear()); mem = {}; key = salt = null }
export async function backup(pass, state) { const s = rnd(16), b = await seal(await derive(pass, s), state); return JSON.stringify({ app: 'kalistenika', v: 1, kdf: 'PBKDF2-SHA256', it: ITER, salt: b64(s), iv: b64(b.iv), ct: b64(b.ct) }) }
export async function restore(pass, text) { const j = JSON.parse(text); if (j.app !== 'kalistenika' || j.v !== 1 || j.it !== ITER) throw Error('format'); return unseal(await derive(pass, un(j.salt)), { iv: un(j.iv), ct: un(j.ct) }) }
