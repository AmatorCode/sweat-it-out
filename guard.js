// Wspólne dla aplikacji i panelu: captcha (dowód pracy, bez firm trzecich) i ocena siły hasła.
const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
// Serwer losuje liczbę i podaje jej skrót. Przeglądarka musi ją znaleźć: człowiek czeka chwilę, a bot płaci za każdą próbę.
export async function solve(c, step = () => 0) {
  for (let n = 0; n <= c.max;) { const q = []; for (let i = 0; i < 2000 && n <= c.max; i++, n++) q.push(crypto.subtle.digest('SHA-256', enc.encode(c.salt + n))); const r = await Promise.all(q); for (let i = 0; i < r.length; i++) if (hex(r[i]) === c.hash) return { ...c, n: n - r.length + i }; step(n / c.max); await new Promise(r => setTimeout(r)) }
  throw Error('captcha');
}
// Pole „Nie jestem robotem”: el to kontener, get pobiera zadanie. Zwraca funkcję, która oddaje rozwiązanie albo zgłasza brak.
export function captcha(el, label, get) {
  let job = null; el.innerHTML = '<label class="cap"><input type="checkbox"><span></span><progress max="1" value="0" hidden></progress></label>'; const b = el.querySelector('input'), p = el.querySelector('progress'); el.querySelector('span').textContent = label;
  const run = () => { b.checked = true; b.disabled = true; p.hidden = false; job = get().then(c => solve(c, v => p.value = v)).then(r => { p.hidden = true; return r }, e => { reset(); throw e }); job.catch(() => 0) }, reset = () => { job = null; b.checked = b.disabled = false; p.hidden = true; p.value = 0 };
  b.onchange = () => { if (b.checked && !job) run() }; return { async take() { if (!job) throw Error('nocaptcha'); const r = await job; reset(); return r }, reset };
}
const COMMON = 'password passw0rd qwerty qwertyuiop qwertz azerty asdfghjkl zxcvbnm letmein welcome iloveyou monkey dragon football baseball superman batman princess sunshine master shadow michael jordan liverpool arsenal chelsea trustno1 whatever starwars computer internet samsung google facebook admin administrator login haslo hasło polska kochanie misiek kasia bartek mateusz marcin warszawa lolek dupa zaq12wsx passwort hallo schalke contraseña motdepasse soleil doudou juventus benfica kalistenika calisthenics calisthenic sweatitout sweat'.split(' ');
export function weak(pass, email = '') { // → true, gdy hasło łatwo złamać
  const p = pass.toLowerCase(), core = p.replace(/[^\p{L}]/gu, ''), un = p.replace(/[@4]/g, 'a').replace(/[0]/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/[$5]/g, 's'), me = email.toLowerCase().split('@')[0];
  if (pass.length < 10 || new Set(p).size < 5 || /^\d+$/.test(p)) return true; if (me.length > 3 && p.includes(me)) return true;
  let run = 1; for (let i = 1; i < p.length; i++) { const d = p.charCodeAt(i) - p.charCodeAt(i - 1); run = Math.abs(d) <= 1 && (i < 2 || d === p.charCodeAt(i - 1) - p.charCodeAt(i - 2)) ? run + 1 : 1; if (run >= 6) return true }
  return COMMON.some(w => (p.includes(w) || un.includes(w)) && p.length - w.length < 6 || core === w);
}
