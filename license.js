// Konto i licencja. Licencję podpisuje serwer (ECDSA P-256), a aplikacja sprawdza ją także offline.
import { PUB, SERVER, VERSION } from './config.js';
const un = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
export const DAY = 864e5, OFFLINE = 30 * DAY, enforced = !!(PUB && SERVER); // po 30 dniach bez kontaktu z serwerem działa wersja podstawowa
export async function verify(code, id) { // → {st, exp, iat} albo null
  try {
    const [b, s] = code.split('.'), k = await crypto.subtle.importKey('raw', un(PUB), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, un(s), enc.encode(b))) return null;
    const p = JSON.parse(new TextDecoder().decode(un(b))); return p.app === 'kalistenika' && p.id === id && p.iat ? p : null;
  } catch { return null }
}
export const newId = () => hex(crypto.getRandomValues(new Uint8Array(8)));
export const serial = id => 'SIO-' + id.toUpperCase().match(/.{4}/g).join('-');
// Hasło nie opuszcza urządzenia: serwer dostaje wynik PBKDF2 (z solą z serwera) i jeszcze raz go skraca z własnym sekretem.
export async function kdf(email, pass) {
  const { salt } = await call('salt', { email }), k = await crypto.subtle.importKey('raw', enc.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(`kalistenika|${salt}|${email.trim().toLowerCase()}`), iterations: 600000 }, k, 256));
}
export async function call(path, body, token) {
  let r, j; try { r = await fetch(`${SERVER}/api/${path}`, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify({ version: VERSION, platform: window.KalNative ? 'app' : 'web', ...body }) }); j = await r.json() } catch { throw Error('net') }
  if (j.error) throw Error(j.error); return j;
}
