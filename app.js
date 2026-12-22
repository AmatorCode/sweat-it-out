import { EX, BY, FREE, KITS, SLOT, SLOTS, makePlan } from './data.js';
import { t, ex, setLang, lang, locale, LANGS } from './i18n.js';
import * as V from './crypto.js';
import { SERVER, VERSION } from './config.js';
import { PLANS, CURRENCY, promo, price } from './prices.js';
import { verify, newId, serial, kdf, call, enforced, DAY, OFFLINE } from './license.js';
import { Stage } from './stage.js';
import { POSES } from './poses.js';
import { captcha, weak } from './guard.js';
const $ = s => document.querySelector(s), B = document.body, N = window.KalNative; // N: most do aplikacji Android
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), num = (n, o) => new Intl.NumberFormat(locale, o).format(n);
const I = { train: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', diet: '<path d="M12 8c-3-3-8-1-8 4 0 5 4 9 6 9 1 0 1-.5 2-.5s1 .5 2 .5c2 0 6-4 6-9 0-5-5-7-8-4zM12 8c0-3 1-4 3-5"/>', prog: '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>', plans: '<path d="M3 8l9-5 9 5-9 5zM3 8v8l9 5 9-5V8M12 13v8"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', pause: '<path d="M9 5v14M15 5v14"/>', play: '<path d="M7 4l13 8-13 8z"/>', next: '<path d="M5 5l9 7-9 7zM19 5v14"/>', prev: '<path d="M19 5l-9 7 9 7zM5 5v14"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', glass: '<path d="M6 4h12l-1.5 16h-9z"/>' };
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const DEF = { v: 1, set: { lang: 'auto', theme: 'auto', q: 'auto', sex: 'm', sound: true, voice: true, level: 1, focus: 'full', kit: 'body', gear: {}, limit: 2000, wgoal: 3, body: {} }, days: {}, rec: {}, wish: 0, endSeen: 0, lic: { id: '', seen: 0 }, acc: { email: '', token: '', license: '', keep: false, until: 0 }, pend: null };
let plan0 = null; // sprawdzona licencja: {st, exp, iat}
let S, stage, plan, sel, view, range = 7, scr = 'train', P = null, web = null, installEv = null;

// ---------- daty ----------
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, toD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) };
const today = () => iso(new Date()), plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), fmt = (d, o) => new Intl.DateTimeFormat(locale, o).format(d), cap = s => s[0].toLocaleUpperCase(locale) + s.slice(1);
const first = () => { try { const l = new Intl.Locale(locale); return ((l.getWeekInfo?.() || l.weekInfo).firstDay) % 7 } catch { return /-US|-CA/.test(locale) ? 0 : 1 } };
const day = k => S.days[k] ||= { note: '', ex: {}, ses: [], food: [], water: 0 };
// ---------- wersja próbna i podstawowa ----------
const nowT = () => Math.max(Date.now(), S.lic.seen - DAY); // cofnięcie zegara nie przedłuża okresu
const paid = () => !enforced || full() && ['paid', 'full'].includes(plan0?.st); // wykupiona, nie próbna
const full = () => !enforced || !!plan0 && plan0.exp > nowT() && nowT() - plan0.iat < OFFLINE;
const lastDay = () => Object.keys(S.days).filter(k => k <= today() && active(S.days[k])).sort().at(-1);
const vis = k => full() || k === today() || k === lastDay();
const days = () => full() ? S.days : Object.fromEntries(Object.entries(S.days).filter(([k]) => k === lastDay()));
const usable = id => full() || FREE.includes(id);
async function paywall() { if (await ask({ title: t('ilim'), text: t('ilimn'), ok: t('ipay'), no: t('close') })) location.hash = 'plans' }
const EM = { pw2: 'epw2', login: 'elogin', code: 'ecode', limit: 'elimit', email: 'eemail', mail: 'emailx', auth: 'eauth', captcha: 'ecap', nocaptcha: 'ecap' }, emsg = e => t(EM[e.message] || 'enet');
async function setAcc(r) { const l = await verify(r.license, S.lic.id); if (!l) throw Error('net'); const was = full(); plan0 = l; Object.assign(S.acc, { email: r.email, license: r.license }, r.token ? { token: r.token, until: r.until, keep: !!r.keep } : {}); S.lic.seen = Math.max(S.lic.seen, Math.min(l.iat, Date.now() + DAY)); await save(true, !r.token); return was !== full() }
// życzenia noworoczne z promocją: raz w roku, 25–31 grudnia, nigdy w trakcie treningu
async function wishes() { const y = promo(Date.now()); if (!enforced || !y || !S?.acc.token || S.wish >= y || P || fm || $('#dlg').open || !$('#lock').hidden) return; S.wish = y; save(true, true); if (await ask({ title: `${t('ny')} ${y}!`, text: `${t('nyw')} ${t('nys')}`, ok: t('ipay'), no: t('close') })) location.hash = 'plans' }
// koniec opłaconego lub próbnego okresu: dane zostają w sejfie, a widok przechodzi w wersję podstawową (także offline i bez restartu)
let wasFull = null; async function expiry() {
  if (!enforced || !S?.acc.token || P || fm || !$('#lock').hidden) return; const f = full(); if (wasFull !== null && wasFull !== f) { replan(); sel = today(); view = new Date(); draw(true) } wasFull = f;
  if (f) { if (S.endSeen) { S.endSeen = 0; save(true, true) } } else if (!S.endSeen && plan0 && !$('#dlg').open) { S.endSeen = 1; save(true, true); if (await ask({ title: t('endt'), text: t('ilimn'), ok: t('ipay'), no: t('close') })) location.hash = 'plans' }
}
setInterval(expiry, 5000);
let syncing = 0; async function sync() { // pobiera stan konta: start, powrót do aplikacji (np. po wpłacie), co godzinę
  if (!enforced || !S?.acc.token || syncing) return; syncing = 1; const tok = S.acc.token;
  try { const r = await call('status', {}, tok); if (S?.acc.token === tok) { const ch = await setAcc(r); if (!P) { if (ch) { replan(); sel = today() } if (ch || scr === 'info' || scr === 'plans') draw(true) } } } catch (e) { if (e.message === 'auth' && S?.acc.token === tok) { S.acc.token = S.acc.license = ''; plan0 = null; save(); if (P) await finish(false); gate('login', t('eauth')) } } finally { syncing = 0 }
}
setInterval(sync, 36e5); addEventListener('online', sync); document.addEventListener('visibilitychange', () => { if (!document.hidden) sync() });
// ---------- logowanie: hasło + kod z e-maila ----------
const pend = () => S?.pend && S.pend.exp > Date.now();
function gate(mode = 'login', msg = '', em = '') {
  const L = $('#lock'), i = (n, type, label, x = '') => `<label>${label}<input name="${n}" type="${type}" required ${x}></label>`; L.hidden = false; if (stage) stage.on = false; if ($('#dlg').open) $('#dlg').close();
  L.innerHTML = `<h1>${t({ login: 'login', reg: 'reg', reset: 'forgot' }[mode])}</h1>${mode === 'reg' ? `<p>${t('regn')}</p>` : ''}<form>${i('email', 'email', t('email'), `autocomplete="username" value="${esc(em)}"`)}${mode === 'reset' ? '' : i('p', 'password', mode === 'reg' ? t('pinph') : t('pinph').split(' (')[0], `autocomplete="${mode === 'reg' ? 'new-password' : 'current-password'}"`)}${mode === 'reg' ? `${i('p2', 'password', t('pw2'), 'autocomplete="new-password"')}<p class="small">${t('strong')}</p>` : ''}<div id="cap"></div><p id="lm" role="alert">${esc(msg)}</p><button class="pri">${t(mode === 'reset' ? 'sendc' : mode === 'reg' ? 'reg' : 'login')}</button></form>
  ${pend() && mode !== 'reset' ? `<button class="ln" data-pend>${t('vere')}</button>` : ''}${mode === 'login' ? `<button class="ln" data-g="reset">${t('forgot')}</button>` : ''}<div class="alt"><p>${t(mode === 'login' ? 'noacc' : 'hasacc')}</p><button data-g="${mode === 'login' ? 'reg' : 'login'}">${t(mode === 'login' ? 'reg' : 'login')}</button></div>`;
  L.querySelectorAll('[data-g]').forEach(b => b.onclick = () => gate(b.dataset.g, '', L.querySelector('[name=email]').value));
  const Q = L.querySelector('[data-pend]'); if (Q) Q.onclick = () => code(S.pend.id, S.pend.email, 'reg');
  const cap = captcha($('#cap'), t('robot'), () => call('captcha', {}));
  sub(async v => { if (mode === 'reg') { if (weak(v.p, v.email)) throw Error('pw'); if (v.p !== v.p2) throw Error('pw2') } const pass = mode === 'reset' ? undefined : await kdf(v.email, v.p), { id } = await call('start', { captcha: await cap.take(), pass, purpose: { login: 'login', reg: 'register', reset: 'reset' }[mode], email: v.email, lang }); if (mode === 'reg') { S.pend = { id, email: v.email, exp: Date.now() + DAY }; await save(true, true) } code(id, v.email, mode) });
}
function sub(run) { const f = $('#lock form'); f.querySelector('input').focus(); f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('.pri'), v = Object.fromEntries(new FormData(f)); b.disabled = true; $('#lm').textContent = ''; try { await run(v) } catch (x) { if ($('#lm')) $('#lm').textContent = x.message === 'pw' ? t('strong') : emsg(x) } b.disabled = false } }
function code(id, email, mode) {
  $('#lock').hidden = false; if (stage) stage.on = false;
  $('#lock').innerHTML = `<h1>${t(mode === 'reg' ? 'vere' : 'confirm')}</h1>${mode === 'reg' ? `<p><b>${t('accok')}</b></p>` : ''}<p>${mode === 'reg' ? t('coden').replace(/10 \p{L}+/u, lang === 'uk' ? '24 год' : '24 h') : t('coden')}<br><b>${esc(email)}</b></p><form><label>${t('code6')}<input name="c" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label>${mode === 'reset' ? `<label>${t('newpw')}<input name="p" type="password" autocomplete="new-password" required></label><label>${t('pw2')}<input name="p2" type="password" autocomplete="new-password" required></label><p class="small">${t('strong')}</p>` : ''}<label class="cap"><input type="checkbox" name="keep" value="1"><span>${t('keep')}</span></label><p id="lm" role="alert"></p><button class="pri">${t('confirm')}</button></form>${mode === 'reg' ? `<button class="ln" id="again">${t('again')}</button>` : ''}<button class="ln" id="gb">${t('gback')}</button>`;
  $('#gb').onclick = () => gate(mode, '', email); const A = $('#again'); if (A) A.onclick = async () => { A.disabled = true; try { await call('resend', { id }); $('#lm').textContent = t('sent') } catch (e) { $('#lm').textContent = emsg(e) } A.disabled = false };
  sub(async v => { if (mode === 'reset') { if (weak(v.p, email)) throw Error('pw'); if (v.p !== v.p2) throw Error('pw2') } const keep = !!v.keep; await setAcc({ keep, ...await call('confirm', { id, code: v.c, serial: S.lic.id, remember: keep, ...(mode === 'reset' ? { pass: await kdf(email, v.p) } : {}) }) }); S.pend = null; save(true, true); const L = $('#lock'); L.hidden = true; L.innerHTML = ''; replan(); sel = today(); draw(); intro() });
}
const peek = k => vis(k) && S.days[k] || { note: '', ex: {}, ses: [], food: [], water: 0 };
const mins = d => Math.round(d.ses.reduce((a, s) => a + s.s, 0) / 60), active = d => d.ses.length > 0 || Object.values(d.ex).some(e => e.done);

// ---------- zapis ----------
let bc; try { bc = new BroadcastChannel('kalistenika'); bc.onmessage = () => { if (!P) location.reload() } } catch { }
let st0; const save = (now, quiet) => { clearTimeout(st0); const f = () => V.save(S.acc.token && !S.acc.keep ? { ...S, acc: { ...S.acc, token: '' } } : S).then(() => quiet || bc?.postMessage(1)).catch(e => console.error('save', e)); if (now) return f(); st0 = setTimeout(f, 250) };
addEventListener('pagehide', () => S && save(true));
function fix(o) { // uzupełnia i sprawdza wczytane dane
  const r = structuredClone(DEF); if (!o || typeof o !== 'object') return r; const n = (x, a, b, d) => Number.isFinite(+x) ? Math.min(b, Math.max(a, +x)) : d;
  for (const k in r.set) if (typeof o.set?.[k] === typeof r.set[k]) r.set[k] = o.set[k];
  r.set.level = n(r.set.level, 1, 3, 1); r.set.limit = n(r.set.limit, 1200, 6000, 2000); r.set.wgoal = n(r.set.wgoal, 1, 14, 3); if (!['full', 'upper', 'legs', 'core'].includes(r.set.focus)) r.set.focus = 'full'; if (!KITS.includes(r.set.kit)) r.set.kit = 'body'; if (r.set.sex !== 'f') r.set.sex = 'm';
  for (const [k, d] of Object.entries(o.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) {
    const q = r.days[k] = { note: String(d.note || '').slice(0, 5000), ex: {}, ses: [], food: [], water: n(d.water, 0, 30, 0) }; if (d.kg) q.kg = n(d.kg, 20, 400, 0);
    for (const [e, v] of Object.entries(d.ex || {})) if (Object.hasOwn(BY, e)) q.ex[e] = { n: n(v.n, 0, 9999, 0), done: !!v.done };
    for (const s of d.ses || []) q.ses.push({ t: n(s.t, 0, 9e15, 0), s: n(s.s, 0, 86400, 0), k: n(s.k, 0, 9999, 0), l: n(s.l, 1, 3, 1) });
    for (const f of d.food || []) q.food.push({ n: String(f.n).slice(0, 80), k: n(f.k, 0, 9999, 0) });
  }
  r.wish = n(o.wish, 0, 9999, 0); r.endSeen = n(o.endSeen, 0, 1, 0); const L = o.lic || {}; r.lic = { id: /^[0-9a-f]{16}$/.test(L.id) ? L.id : '', seen: n(L.seen, 0, 9e15, 0) }; const A = o.acc || {}; r.acc = { email: String(A.email || '').slice(0, 200), token: /^[0-9a-f]{64}$/.test(A.token) ? A.token : '', license: String(A.license || '').slice(0, 900), keep: !!A.keep, until: n(A.until, 0, 9e15, 0) };
  const Q = o.pend; if (Q && /^[0-9a-f]{32}$/.test(Q.id) && +Q.exp > Date.now()) r.pend = { id: Q.id, email: String(Q.email || '').slice(0, 200), exp: +Q.exp }; // konto czeka na kod z e-maila
  for (const e of ['pushup', 'pullup', 'squat', 'plank', 'hang']) if (o.rec?.[e]) r.rec[e] = n(o.rec[e], 0, 99999, 0); return r;
}

// ---------- dźwięk i głos ----------
let ac; const audio = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume() } catch { } };
function beep(f = 880, d = .12, at = 0, v = .3) { if (!S.set.sound || !ac) return; const T = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .01); g.gain.exponentialRampToValueAtTime(.001, T + d); o.connect(g).connect(ac.destination); o.start(T); o.stop(T + d + .02) }
const gong = () => { beep(784, .18); beep(1175, .4, .15, .38) }, fanfare = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .35, i * .15));
function say(s) { if (!S.set.voice) return; if (N?.speak) return N.speak(s, lang); try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = locale; const v = speechSynthesis.getVoices().find(v => v.lang.slice(0, 2) === lang); if (v) u.voice = v; speechSynthesis.speak(u) } catch { } }

// ---------- okna ----------
function ask({ title, text = '', fields = '', ok = t('ok'), no = t('cancel') }) {
  const d = $('#dlg'); d.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}${fields}<div class="row">${no ? `<button value="" formnovalidate>${esc(no)}</button>` : ''}<button class="pri" value="1">${esc(ok)}</button></div></form>`; d.returnValue = ''; d.showModal();
  d.querySelector('input,select')?.focus(); if (!d.querySelector('input,select')) d.querySelector('.pri').focus();
  d.querySelector('form').onkeydown = e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); d.querySelector('.pri').click() } };
  return new Promise(r => d.onclose = () => { const q = {}; d.querySelectorAll('[name]').forEach(i => q[i.name] = i.type === 'file' ? i.files[0] : i.value); r(d.returnValue ? q : null); d.innerHTML = '' });
}
const tell = (title, text) => ask({ title, text, no: '' });
async function file(name, text, type) {
  if (web) { try { await web.save({ filename: name, data: text }) } catch { } return } if (N?.saveText) return N.saveText(name, type, text);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
}

// ---------- ekrany ----------
const seg = (a, k, opts, cur) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-a="${a}" data-k="${k}" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${esc(l)}</button>`).join('')}</div>`;
const opt = (a, cur) => a.map(([v, l]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(l)}</option>`).join('');
const clock = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const mus = e => e.mus.map(m => t('m' + m)).join(', ');
const streak = () => { let d = new Date(), n = 0; if (!active(peek(iso(d)))) d = plus(d, -1); while (active(peek(iso(d)))) { n++; d = plus(d, -1) } return n };
const all = () => { let m = 0, w = 0, k = 0; const e = {}; for (const d of Object.values(days())) { m += d.ses.reduce((a, s) => a + s.s, 0); w += d.ses.length; k += d.ses.reduce((a, s) => a + s.k, 0); for (const i in d.ex) if (d.ex[i].done) e[i] = (e[i] || 0) + Math.max(1, d.ex[i].n) } return { m: Math.round(m / 60), w, k: Math.round(k), e } };
const best = () => { let b = 0, n = 0, p; for (const k of Object.keys(days()).filter(k => active(S.days[k])).sort()) { n = p && iso(plus(toD(p), 1)) === k ? n + 1 : 1; b = Math.max(b, n); p = k } return b };
const week = () => { const d = new Date(), s = plus(d, -((d.getDay() - first() + 7) % 7)); let n = 0; for (let i = 0; i < 7; i++) n += peek(iso(plus(s, i))).ses.length; return n };

const money = n => num(n / 100, { style: 'currency', currency: CURRENCY, currencyDisplay: 'narrowSymbol' });
const verText = () => !full() ? t('ilim') : plan0.st === 'trial' ? `${t('itrial')} ${num(Math.ceil((plan0.exp - nowT()) / DAY))}` : plan0.exp > 4e12 ? t('full0') : `${t('ifull')} ${esc(fmt(new Date(plan0.exp), { dateStyle: 'long' }))}`;
const scrs = {
  train() {
    const s = S.set, w = week();
    return `<div class="col"><div><h1>${t('plan15')}</h1><p class="mute">${t('wgoal')}: ${num(w)} / ${num(s.wgoal)}</p></div>
    <div><span class="lab">${t('kit')}</span><div class="kits">${KITS.map(k => `<button data-a="kit" data-v="${k}" aria-pressed="${k === (full() ? s.kit : 'body')}">${full() || k === 'body' ? '' : ic('lock')}${t('k' + k)}</button>`).join('')}</div>${full() && s.kit !== 'body' ? `<p class="mute small" style="margin-top:.4rem">${t(s.kit === 'str' ? 'strn' : 'kitn')}</p>` : ''}</div>
    <div><span class="lab">${t('level')}</span>${seg('set', 'level', [1, 2, 3].map(i => [i, t('l' + i)]), s.level)}</div>
    <div><span class="lab">${t('focus')}</span>${seg('set', 'focus', ['full', 'upper', 'legs', 'core'].map(i => [i, t(i)]), s.focus)}</div>
    ${full() && s.kit !== 'body' ? '' : `<div><span class="lab">${t('gear')}</span><div class="row">${['bar', 'chair', 'par'].map(g => `<button class="chip" data-a="gear" data-v="${g}" aria-pressed="${!!s.gear[g]}">${t(g)}</button>`).join('')}</div></div>`}
    <button id="go" class="pri" data-a="go">${t('start')}</button>
    <div><div class="row sp"><h2>${t('list')}</h2><button data-a="shuffle">${t('shuffle')}</button></div>
    <ol class="plan">${plan.map((id, i) => `<li><button data-a="show" data-v="${id}"><time>${clock(i * SLOT)}</time><span>${esc(ex(id).n)}</span></button><button class="ic" data-a="swap" data-v="${i}" aria-label="${t('swap')}: ${esc(ex(id).n)}">${ic('swap')}</button></li>`).join('')}</ol></div>
    <details><summary>${t('all')} (${EX.length})</summary>${KITS.map(k => `<h3 style="margin:1rem 0 .3rem">${t('k' + k)}</h3><ol class="plan">${EX.filter(e => e.kit === k).sort((a, b) => usable(b.id) - usable(a.id)).map(e => `<li><button data-a="show" data-v="${e.id}" ${usable(e.id) ? '' : 'style="opacity:.6"'}>${usable(e.id) ? '' : ic('lock')}<span><b>${esc(ex(e.id).n)}</b><br><span class="mute small">${esc(ex(e.id).d)}</span></span></button></li>`).join('')}</ol>`).join('')}</details>
    <p class="mute small">${t('health')}</p></div>`;
  },
  cal() {
    const y = view.getFullYear(), m = view.getMonth(), f = first(), off = (new Date(y, m, 1).getDay() - f + 7) % 7, n = new Date(y, m + 1, 0).getDate(), d = peek(sel), T = today();
    const wd = [...Array(7)].map((_, i) => `<span>${esc(fmt(new Date(2024, 0, 7 + f + i), { weekday: 'short' }))}</span>`).join('');
    const cells = [...Array(n)].map((_, i) => { const k = iso(new Date(y, m, i + 1)), q = peek(k), mm = mins(q); return `<button class="day ${mm ? 'w' : active(q) || Object.keys(q.ex).length ? 'd' : ''} ${k === T ? 't' : ''}" data-a="day" data-v="${k}" aria-pressed="${k === sel}" aria-label="${esc(fmt(toD(k), { dateStyle: 'long' }))}${mm ? `, ${mm} ${t('min')}` : ''}">${i + 1}<small>${mm ? `${mm} ${t('min')}` : ''}${q.note ? '<i class="n"></i>' : ''}</small></button>` }).join('');
    const list = Object.entries(d.ex);
    return `<div class="two col"><div class="col"><div class="row sp"><h1>${esc(cap(fmt(view, { month: 'long', year: 'numeric' })))}</h1><div class="row"><button class="ic" data-a="mon" data-v="-1" aria-label="${t('prevm')}">${ic('left')}</button><button data-a="now">${t('today')}</button><button class="ic" data-a="mon" data-v="1" aria-label="${t('next')}">${ic('right')}</button></div></div>
    <div class="mon">${wd}${'<i></i>'.repeat(off)}${cells}</div><button data-a="pcal">${web ? t('savehtml') : t('print')}</button></div>
    <div class="col"><div><h2>${esc(cap(fmt(toD(sel), { weekday: 'long', day: 'numeric', month: 'long' })))}</h2>${d.ses.map(s => `<p class="mute">${s.t ? fmt(new Date(s.t), { timeStyle: 'short' }) : ''} · ${clock(s.s)} ${t('min')} · ${t('l' + s.l)} · ${num(Math.round(s.k))} ${t('kcal')}</p>`).join('')}</div>
    <label><span class="lab">${t('note')}</span><textarea data-i="note" maxlength="5000" placeholder="${t('noteph')}">${esc(d.note)}</textarea></label>
    <div><span class="lab">${t('exdone')}</span><p class="mute small">${t('exhint')}</p>${list.map(([id, e]) => `<div class="li"><input type="checkbox" id="c-${id}" data-i="done" data-k="${id}" ${e.done ? 'checked' : ''}><label for="c-${id}" style="flex:1">${esc(ex(id).n)} <span class="mute small">${e.n ? `${num(e.n)} × 30 ${t('sec')}` : e.done ? '' : t('planned')}</span></label><button class="ic" data-a="dex" data-v="${id}" aria-label="${t('del')}">${ic('x')}</button></div>`).join('')}
    <div class="row" style="margin-top:.7rem;flex-wrap:nowrap"><select id="addex" aria-label="${t('addex')}">${opt(EX.filter(e => !d.ex[e.id] && usable(e.id)).map(e => [e.id, ex(e.id).n]).sort((a, b) => a[1].localeCompare(b[1], locale)))}</select><button class="pri" data-a="aex">${t('add')}</button></div></div>
    <label><span class="lab">${t('weight')}</span><input type="number" inputmode="decimal" min="20" max="400" step="0.1" data-i="kg" value="${d.kg || ''}"></label></div></div>`;
  },
  diet() {
    const k = today(), d = peek(k), L = S.set.limit, food = full() ? d.food : d.food.slice(0, 1), sum = food.reduce((a, f) => a + f.k, 0), b = S.set.body, r = L - sum;
    const recent = [...new Map(Object.keys(days()).sort().reverse().slice(0, 30).flatMap(k => S.days[k].food).map(f => [f.n, f])).values()].slice(0, 6);
    return `<div class="two col"><div class="col"><div><h1>${t('diet')}</h1><p class="mute">${esc(cap(fmt(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })))}</p></div>
    <div><p><span class="kc">${num(Math.abs(r))}</span> ${t('kcal')} ${r < 0 ? t('over') : t('left')}</p><div class="meter ${r < 0 ? 'o' : ''}" style="margin:.6rem 0"><i style="width:${Math.min(100, sum / L * 100)}%"></i></div><p class="mute">${num(sum)} / ${num(L)} ${t('kcal')}</p></div>
    <div><div class="food"><input id="fn" maxlength="80" list="fl" placeholder="${t('meal')}" aria-label="${t('meal')}"><input id="fk" type="number" inputmode="numeric" min="1" max="9999" placeholder="${t('kcal')}" aria-label="${t('kcal')}"><button class="pri" data-a="food">${t('add')}</button></div><datalist id="fl">${recent.map(f => `<option value="${esc(f.n)}">`).join('')}</datalist>
    ${food.map((f, i) => `<div class="li"><span>${esc(f.n)}</span><b>${num(f.k)}</b><button class="ic" data-a="dfood" data-v="${i}" aria-label="${t('del')}">${ic('x')}</button></div>`).join('')}</div>
    <div><span class="lab">${t('water')}: ${num(d.water)}</span><div class="gl">${[...Array(Math.max(8, d.water + (d.water >= 8)))].map((_, i) => `<button data-a="water" data-v="${i + 1}" aria-pressed="${i < d.water}" aria-label="${i + 1}">${ic('glass')}</button>`).join('')}</div></div></div>
    <div class="col"><label><span class="lab">${t('limit')} (${t('kcal')})</span><input type="number" inputmode="numeric" min="1200" max="6000" step="50" data-i="limit" value="${L}"></label>
    <details ${b.open ? 'open' : ''}><summary>${t('calc')}</summary><div class="f2"><label>${t('sex')}<select id="b-s">${opt([['f', t('fem')], ['m', t('mal')]], b.s)}</select></label><label>${t('age')}<input id="b-a" type="number" min="18" max="110" value="${b.a || ''}"></label><label>${t('height')}<input id="b-h" type="number" min="120" max="230" value="${b.h || ''}"></label><label>${t('weight')}<input id="b-w" type="number" min="30" max="300" step=".1" value="${b.w || ''}"></label><label>${t('act')}<select id="b-t">${opt([[1.2, t('a1')], [1.375, t('a2')], [1.55, t('a3')], [1.725, t('a4')]], b.t || 1.375)}</select></label><label>${t('goal')}<select id="b-g">${opt([[0, t('g0')], [1, t('g1')], [2, t('g2')]], b.g || 0)}</select></label></div>
    <div class="row sp" style="margin:.8rem 0"><p><b class="big" id="cr" style="font-size:2rem"></b></p><button class="pri" data-a="uselim">${t('use')}</button></div><p class="mute small">${t('calcn')}</p></details>
    <div><h2 style="margin-bottom:.8rem">${t('tips')}</h2><ul class="tips">${[1, 2, 3, 4, 5].map(i => `<li>${t('t' + i)}</li>`).join('')}</ul></div></div></div>`;
  },
  prog() {
    const a = all(), R = [['pushup', 'reps'], ['pullup', 'reps'], ['squat', 'reps'], ['plank', 'sec'], ['hang', 'sec']];
    return `<div class="col"><div class="row sp"><h1>${t('prog')}</h1><button data-a="pprog">${web ? t('savehtml') : t('print')}</button></div>${stats(a)}
    <div class="two col"><div class="col"><div class="col" style="gap:.7rem"><h2>${t('cmin')}</h2>${seg('range', '', [[7, t('r7')], [30, t('r30')], [12, t('r12')]], range)}${bars()}</div><div><h2 style="margin-bottom:.7rem">${t('cwei')}</h2>${weight()}</div></div>
    <div class="col"><div><h2 style="margin-bottom:.7rem">${t('ctop')}</h2>${top5(a)}</div>
    <div><h2>${t('rec')}</h2><p class="mute small" style="margin-bottom:.6rem">${t('recn')}</p><div class="f2">${R.map(([e, u]) => `<label>${esc(ex(e).n)} (${t(u)})<input type="number" inputmode="numeric" min="0" data-i="rec" data-k="${e}" value="${S.rec[e] || ''}"></label>`).join('')}</div></div>
    <div><h2 style="margin-bottom:.7rem">${t('badges')}</h2><div class="bad">${badges(a).map((y, i) => `<span class="${y ? 'y' : ''}">${t('b' + (i + 1))}</span>`).join('')}</div></div></div></div></div>`;
  },
  set() {
    const s = S.set, sw = (k, l) => `<div class="li"><label for="s-${k}" style="flex:1">${t(l)}</label><input type="checkbox" id="s-${k}" data-i="sw" data-k="${k}" ${s[k] ? 'checked' : ''}></div>`;
    return `<div class="two col"><div class="col"><h1>${t('set')}</h1>${V.persistent ? '' : `<p><b>${t('nosave')}</b></p>`}${installEv ? `<button class="pri" data-a="inst">${t('install')}</button>` : ''}
    <label><span class="lab">${t('lang')}</span><select data-i="lang">${opt([['auto', `${t('auto')} (${LANGS[lang]})`], ...Object.entries(LANGS)], s.lang)}</select></label>
    <div><span class="lab">${t('theme')}</span>${seg('set', 'theme', [['auto', t('auto')], ['light', t('light')], ['dark', t('dark')]], s.theme)}</div>
    <div><span class="lab">${t('trainer')}</span>${seg('set', 'sex', [['f', t('her')], ['m', t('him')]], s.sex)}</div>
    <div><span class="lab">${t('qual')}</span>${seg('set', 'q', [['auto', 'Auto'], ['hd', 'HD'], ['uhd', 'UHD 4K']], s.q)}<p class="mute small" id="res" style="margin-top:.4rem"></p></div>
    <label><span class="lab">${t('wgoal')}</span><input type="number" min="1" max="14" data-i="wgoal" value="${s.wgoal}"></label>
    <div>${sw('sound', 'sound')}${sw('voice', 'voice')}</div></div>
    <div class="col"><h2>${t('sec1')}</h2><p>${t('secn')}</p>
    <div class="row">${V.isPin() ? `<button data-a="pinoff">${t('pinoff')}</button><button data-a="lock">${t('lock')}</button>` : `<button data-a="pin">${t('pinset')}</button>`}</div>
    <div class="row"><button data-a="exp">${t('exp')}</button><button data-a="imp">${t('imp')}</button></div><button data-a="wipe" style="color:var(--track);justify-self:start">${t('wipe')}</button></div></div>`;
  },
  plans() {
    const sale = promo(Date.now());
    return `<div class="col"><div><h1>${t('plans')}</h1>${enforced ? `<p><b>${verText()}</b></p>` : ''}</div>${sale ? `<p class="ny"><b>${t('ny')} ${sale}!</b> ${t('nyw')} ${t('nys')}</p>` : ''}<p>${t('incl')}</p>
    <div class="plans">${Object.keys(PLANS).map(p => `<section><h2>${t('p' + p)}</h2><p>${sale ? `<s>${money(PLANS[p].price)}</s> ` : ''}<b>${money(price(p, Date.now()))}</b></p><button class="pri" data-a="pay" data-v="${p}" aria-label="${t('buy')}: ${t('p' + p)}">${t('buy')}</button></section>`).join('')}</div>
    <p class="mute">${t('isupn')}</p><p class="mute">${t('ilimn')}</p><button data-a="film">${t('seef')}</button></div>`;
  },
  info() {
    const L = S.lic;
    return `<div class="two col"><div class="col"><div><h1>${t('app')}</h1><p class="mute">${t('ver')} ${VERSION} · Amator Code</p></div>${reg || N ? `<button data-a="upd" style="justify-self:start">${t('updc')}</button>` : ''}<p>${t('iabout')}</p>
    ${enforced ? `<div><h2>${t('istat')}</h2><p style="margin:.4rem 0"><b>${verText()}</b></p><p class="mute">${t('ilimn')}</p></div>` : ''}
</div>
    <div class="col">${enforced ? `<div class="col" style="gap:.6rem"><h2>${t('acc')}</h2><p style="overflow-wrap:anywhere">${esc(S.acc.email)}</p><p class="mute">${t('serial')}: <b style="user-select:all">${serial(L.id)}</b></p><div class="row"><button data-a="chpw">${t('chpw')}</button><button data-a="logout">${t('logout')}</button><button data-a="delacc" style="color:var(--track)">${t('delacc')}</button></div></div>` : ''}
    <div><h2>${t('sec1')}</h2><p>${t('secn')}</p>${enforced ? `<p>${t('secs')}</p>` : ''}</div><p>${t('health')}</p><p class="mute small">${t('lic')}</p></div></div>`;
  }
};
const badges = a => [a.w >= 1, best() >= 7, a.w >= 10, a.w >= 50, a.m >= 1000, Object.keys(a.e).length >= 30];
const stats = a => `<div class="stats">${[[streak(), 'streak'], [a.w, 'works'], [a.m, 'total'], [a.k, 'burn']].map(([n, l]) => `<div><b>${num(n)}</b>${t(l)}</div>`).join('')}</div>`;
const top5 = a => { const e = Object.entries(a.e).sort((x, y) => y[1] - x[1]).slice(0, 6); return e.length ? e.map(([i, n]) => `<div class="hb"><span>${esc(ex(i).n)}</span><b>${num(n)}×</b><i style="width:${n / e[0][1] * 100}%"></i></div>`).join('') : `<p class="mute">${t('empty')}</p>` };
function bars() {
  const T = new Date(); let a;
  if (range === 12) a = [...Array(12)].map((_, i) => { const d = new Date(T.getFullYear(), T.getMonth() - 11 + i, 1), p = iso(d).slice(0, 7); return [fmt(d, { month: 'narrow' }), Object.keys(days()).filter(k => k.startsWith(p)).reduce((s, k) => s + mins(S.days[k]), 0)] });
  else a = [...Array(range)].map((_, i) => { const d = plus(T, i - range + 1); return [range === 7 ? fmt(d, { weekday: 'short' }) : (range - 1 - i) % 5 ? '' : fmt(d, { day: 'numeric', month: 'numeric' }), mins(peek(iso(d)))] });
  const m = Math.max(15, ...a.map(x => x[1])); return `<div><div class="chart" role="img" aria-label="${t('cmin')}: ${a.filter(x => x[1]).map(x => x.join(' ')).join(', ')}">${a.map(([, v]) => `<div>${v || ''}<i style="height:${v / m * 86}%"></i></div>`).join('')}</div><div class="xl">${a.map(([l]) => `<span>${esc(l)}</span>`).join('')}</div></div>`;
}
function weight() {
  const a = Object.keys(days()).sort().filter(k => S.days[k].kg).slice(-60).map(k => [+toD(k), S.days[k].kg]); if (a.length < 2) return a.length ? `<p><b class="big" style="font-size:2rem">${num(a[0][1])} kg</b></p>` : `<p class="mute">${t('empty')}</p>`;
  const v = a.map(x => x[1]), lo = Math.min(...v) - .5, hi = Math.max(...v) + .5, x0 = a[0][0], x1 = a.at(-1)[0];
  return `<div class="row sp small mute"><span>max ${num(Math.max(...v))} kg</span><span>min ${num(Math.min(...v))} kg</span></div><svg class="line" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="${t('cwei')}"><polyline points="${a.map(([x, y]) => `${(x - x0) / (x1 - x0) * 100},${100 - (y - lo) / (hi - lo) * 100}`).join(' ')}"/></svg><div class="row sp small"><span>${fmt(x0, { dateStyle: 'short' })} · ${num(v[0])} kg</span><b>${fmt(x1, { dateStyle: 'short' })} · ${num(v.at(-1))} kg</b></div>`;
}
function draw(keep) { const p = $('#panel'), y = p.scrollTop; B.dataset.s = scr; p.innerHTML = scrs[scr](); p.scrollTop = keep ? y : 0; nav(); if (scr === 'diet') calc(); resInfo(); if (scr === 'train') hud(); if (stage) stage.on = scr === 'train' || !!fm }
function nav() { $('#nav').innerHTML = ['train', 'cal', 'diet', 'prog', 'plans', 'set', 'info'].map(k => `<button data-a="go2" data-v="${k}" ${k === scr ? 'aria-current="page"' : ''} aria-label="${t(k)}">${ic(k)}<span>${t(k)}</span></button>`).join('') }
function hud() { if (P || fm) return; const e = BY[stage?.id || 'march']; $('#hud').innerHTML = `<div class="name big">${esc(ex(e.id).n)}</div><div style="text-shadow:0 1px 6px #7a1c0c">${esc(cap(mus(e)))}</div>` }
function resInfo() { const r = $('#res'); if (r && stage) r.textContent = `${t('screen')}: ${Math.round(innerWidth * devicePixelRatio)}×${Math.round(innerHeight * devicePixelRatio)} · 3D: ${stage.W || 0}×${stage.H || 0} · HDR 16 bit · ${S.set.q === 'auto' ? t('qauto') : S.set.q.toUpperCase()}` }
function show(id) { stage?.show(id); stage?.setMuscles(BY[id].mus); hud() }
function replan() { plan = makePlan(S.set.level, S.set.focus, S.set.gear, full(), full() ? S.set.kit : 'body') }
function theme() { const d = S.set.theme === 'dark' || S.set.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches; document.documentElement.dataset.theme = d ? 'dark' : 'light'; stage?.setTheme(d) }
function apply() { setLang(S.set.lang); document.title = t('app'); theme(); stage?.setSex(S.set.sex); if (stage && stage.quality !== S.set.q) stage.setQuality(S.set.q) }
const bmr = () => { const v = i => +$(i).value, s = $('#b-s').value, a = v('#b-a'), h = v('#b-h'), w = v('#b-w'); if (!(a >= 18 && h >= 120 && w >= 30)) return 0; const g = v('#b-g'), low = w / (h / 100) ** 2 < 20; const k = (10 * w + 6.25 * h - 5 * a + (s === 'm' ? 5 : -161)) * v('#b-t'); S.set.body = { s, a, h, w, t: v('#b-t'), g, open: 1 }; return Math.max(1200, Math.min(6000, Math.round((k + (g === 1 && !low ? -Math.min(400, k * .15) : g === 2 ? 250 : 0)) / 10) * 10)) };
const calc = () => { const k = bmr(); $('#cr').textContent = k ? `${num(k)} ${t('kcal')}` : '–' };

// ---------- odtwarzacz: 30 × 30 s, sam zmienia ćwiczenia ----------
let wl; const wake = async () => { try { wl = await navigator.wakeLock?.request('screen') } catch { } };
const kgNow = () => { const k = Object.keys(S.days).sort().reverse().find(k => S.days[k].kg); return k ? S.days[k].kg : S.set.body.w || 75 };
function go() {
  audio(); wake(); P = { plan: [...plan], i: 0, phase: 'ready', left: 8, last: performance.now(), pause: false, sec: 0, kc: 0, id: Date.now(), date: today(), beep: 0 }; B.dataset.play = 1; N?.keepOn?.(true);
  stage && (stage.uaz = stage.uel = 0, stage.zoom = 1, 1); show(P.plan[0]); say(`${t('ready')}. ${ex(P.plan[0]).n}`); pdraw(); P.iv = setInterval(tick, 100);
}
function pdraw() {
  const id = P.plan[P.i], n = P.plan[P.i + 1], e = ex(id);
  $('#hud').innerHTML = `<div><div class="bars">${P.plan.map((_, i) => `<i><b style="width:${i < P.i ? 100 : 0}%"></b></i>`).join('')}</div><div class="top"><span>${P.i + 1} / ${SLOTS}</span><span id="tot"></span></div></div>
  <div class="now"><div class="nowt"><div class="name big">${P.phase === 'ready' ? `${t('ready')}: ` : ''}${esc(e.n)}</div><div class="cnt" id="cnt" role="timer"></div><div class="d">${esc(e.d)}</div></div>
  <div class="nx"><span>${n ? `${t('next')}: ${esc(ex(n).n)}` : ''}</span></div>
  <div class="ctl"><button data-a="pprev" aria-label="${t('back')}">${ic('prev')}</button><button class="pri" data-a="ppause" aria-label="${P.pause ? t('resume') : t('pause')}">${ic(P.pause ? 'play' : 'pause')}</button><button data-a="pnext" aria-label="${t('skip')}">${ic('next')}</button><button data-a="pend" aria-label="${t('end')}">${ic('stop')}</button></div></div>`; pnum(); cover();
}
function cover() { const c = $('.now'); if (!P && !fm || !stage || !c) return; const r = c.getBoundingClientRect(); innerWidth > innerHeight ? stage.cover(.03, r.right / innerWidth) : stage.cover((innerHeight - r.top) / innerHeight, 0) }
function pnum() { const c = $('#cnt'); if (!c) return; const s = Math.max(0, Math.ceil(P.left)); c.textContent = s; c.classList.toggle('hot', s <= 3); $('#tot').textContent = clock((SLOTS - P.i - 1) * SLOT + (P.phase === 'run' ? s : SLOT)); if (P.phase === 'run') document.querySelectorAll('.bars b')[P.i].style.width = (1 - P.left / SLOT) * 100 + '%' }
function log() { // zapis po każdym ćwiczeniu, więc przerwany trening też zostaje
  if (P.phase !== 'run') return; const s = Math.min(SLOT, SLOT - P.left); if (s < 1) return; const id = P.plan[P.i], d = day(P.date); P.sec += s; P.kc += BY[id].met * 3.5 * kgNow() / 200 * s / 60;
  if (s >= 15) { const e = d.ex[id] ||= { n: 0, done: false }; e.n++; e.done = true }
  if (P.sec >= 15) { const q = d.ses.find(x => x.t === P.id), v = { t: P.id, s: Math.round(P.sec), k: Math.round(P.kc), l: S.set.level }; q ? Object.assign(q, v) : d.ses.push(v) } save();
}
function step(j) { if (j >= SLOTS) return finish(true); P.i = Math.max(0, j); P.phase = 'run'; P.left = SLOT; P.half = false; P.beep = 0; const id = P.plan[P.i]; gong(); navigator.vibrate?.(120); show(id); if (stage) stage.half = false; say(ex(id).n); pdraw() }
function tick() {
  const T = performance.now(), dt = (T - P.last) / 1000; P.last = T; if (P.pause) return; P.left -= dt;
  let over = 0; while (P && P.left <= 0 && over++ < SLOTS) { const rest = P.left; P.left = 0; log(); step(P.phase === 'ready' ? P.i : P.i + 1); if (P) P.left += rest }
  if (!P) return; const s = Math.ceil(P.left); if (s <= 3 && s > 0 && P.beep !== s) { P.beep = s; beep(620, .09) }
  if (P.phase === 'run' && P.left <= SLOT / 2 && !P.half) { P.half = true; if (POSES[P.plan[P.i]].half) { if (stage) { stage.half = true; stage.prev = { q: stage.cur, t: 0 } } beep(990, .2); say(t('half')) } } pnum();
}
function pause(v = !P.pause) { P.pause = v; if (stage) stage.speed = v ? 0 : 1; if (v) try { speechSynthesis.cancel() } catch { } pdraw() }
async function finish(ok) {
  clearInterval(P.iv); if (!ok) log(); const q = P; P = null; delete B.dataset.play; N?.keepOn?.(false); try { wl?.release() } catch { } if (stage) { stage.speed = 1; stage.cover(.14, 0) } await save(true); if (ok) { fanfare(); say(t('done')) }
  sel = q.date; view = toD(sel); show('march'); draw(); if (q.sec >= 15) await tell(ok ? t('done') : t('saved'), `${clock(q.sec)} ${t('min')} · ${num(Math.round(q.kc))} ${t('kcal')}${ok ? `\n${t('saved')}` : ''}`);
  if (q.sec >= 15 && !paid()) film(); // wersja próbna i podstawowa
}
// ---------- filmik 15 s: 5 ujęć po 3 s, rysowany na żywo w języku użytkownika ----------
const FILM = ['pullup', 'dbpress', 'bbthrust', 'rope', 'handstand']; let fm = null, shown = false;
// po włączeniu aplikacji, raz na uruchomienie, tylko bez wykupionej pełnej wersji
function intro() { if (shown) return; if (paid()) return shown = true; if (!S?.acc.token || P || fm || $('#dlg').open || !$('#lock').hidden) return; shown = true; film(true) }
function film(start) {
  if (P || fm) return; audio(); fm = { i: -1, start, t0: performance.now() }; B.dataset.play = 1; B.dataset.film = 1; if (stage) { stage.on = true; stage.uaz = -.35; stage.uel = 0; stage.zoom = 1.05 }
  fm.iv = setInterval(() => { const T = (performance.now() - fm.t0) / 1000, i = Math.min(FILM.length - 1, T / 3 | 0); if (i !== fm.i) shot(i); if (stage) stage.uaz = -.35 + T * .055; const b = document.querySelectorAll('.bars b'); b.forEach((e, j) => e.style.width = Math.max(0, Math.min(1, T / 3 - j)) * 100 + '%'); if (T >= 15) { clearInterval(fm.iv); $('#hud .now')?.classList.add('end') } }, 50);
}
function shot(i) {
  fm.i = i; const id = FILM[i], last = i === 4, low = num(price('d30', Date.now()) / 100, { style: 'currency', currency: CURRENCY, currencyDisplay: 'narrowSymbol' }); if (stage) { stage.setSex(i % 2 ? S.set.sex : S.set.sex === 'm' ? 'f' : 'm'); stage.show(id, true); stage.setMuscles(BY[id].mus) } // bez 3D zostają same napisy
  if (ac?.state === 'running') for (let b = 0; b < 6; b++) { beep(b % 2 ? 196 : 98, .16, b * .5, .28); if (b % 2 === 0) beep([392, 494, 440, 523, 587][i] * (b === 4 ? 1.25 : 1), .4, b * .5 + .25, .12) }
  $('#hud').innerHTML = `<div><div class="bars">${FILM.map((_, j) => `<i><b style="width:${j < i ? 100 : 0}%"></b></i>`).join('')}</div><button class="back" data-a="filmhome"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>${t('gback')}</button></div><div class="now film"><div class="name big">${i === 1 ? `${EX.length} ` : ''}${t(i || !fm.start ? 'f' + (i + 1) : 'f0')}${last ? ` ${low}` : ''}</div>${last && promo(Date.now()) ? `<div class="d">${t('nys')}</div>` : ''}<div class="row"><button data-a="filmx">${t(last ? 'close' : 'skip')}</button><button class="pri" data-a="filmgo">${t('ipay')}</button></div></div>`; cover();
}
function filmEnd(to) { if (!fm) return; clearInterval(fm.iv); fm = null; delete B.dataset.play; delete B.dataset.film; if (stage) { stage.uaz = 0; stage.zoom = 1; stage.setSex(S.set.sex); stage.cover(.14, 0); stage.show('squat', true); stage.setMuscles(BY.squat.mus) } if (to && scr !== to) { scr = to; location.hash = to } draw(); hud(); setTimeout(update, 800); setTimeout(wishes, 1500) }
document.addEventListener('visibilitychange', () => { if (P && !document.hidden) wake(); if (document.hidden) hid = Date.now(); else if (V.isPin() && S && !P && hid && Date.now() - hid > 5 * 60e3) lock() }); let hid = 0;

// ---------- wydruk ----------
async function print(html, title) {
  if (web) { const css = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules] } catch { return [] } }).filter(r => !(r instanceof CSSFontFaceRule)).map(r => r.cssText).join('\n').replace(/body\s*>\s*\*/g, '.zz').replace(/@media print/g, '@media all').replace(/<\//g, ''); return file(`${title}.html`, `<!DOCTYPE html><html lang="${lang}" data-theme="light"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title><style>${css}html,body{overflow:visible!important;height:auto!important;display:block!important}body{padding:16px}</style><body><div id="print">${html}</div>`, 'text/html') }
  $('#print').innerHTML = html; await document.fonts?.ready; if (N?.print) return N.print(title); const o = document.title; document.title = title; window.print(); document.title = o;
}
function pcal() {
  const y = view.getFullYear(), m = view.getMonth(), f = first(), off = (new Date(y, m, 1).getDay() - f + 7) % 7, n = new Date(y, m + 1, 0).getDate(), used = new Set(), title = cap(fmt(view, { month: 'long', year: 'numeric' })), C = Array(off).fill('<td></td>'); let det = '';
  for (let i = 1; i <= n; i++) { const k = iso(new Date(y, m, i)), d = peek(k), e = Object.keys(d.ex); e.forEach(x => used.add(x)); const mm = mins(d); C.push(`<td><b>${i}</b>${mm ? ` · ${mm} ${t('min')}` : ''}<br>${e.slice(0, 5).map(x => esc(ex(x).n)).join(', ')}${e.length > 5 ? ` +${e.length - 5}` : ''}${d.note ? `<br><i>${esc(d.note.slice(0, 50))}${d.note.length > 50 ? '…' : ''}</i>` : ''}</td>`); if (e.length || d.note) det += `<tr><td><b>${esc(fmt(toD(k), { weekday: 'long', day: 'numeric', month: 'long' }))}</b>${mm ? `<br>${mm} ${t('min')} · ${num(d.ses.reduce((a, s) => a + s.k, 0))} ${t('kcal')}` : ''}</td><td>${e.map(x => `${d.ex[x].done ? '☑' : '☐'} ${esc(ex(x).n)}${d.ex[x].n ? ` (${d.ex[x].n}×30 ${t('sec')})` : ''}`).join(', ')}${d.note ? `<br><i>${esc(d.note)}</i>` : ''}</td></tr>` }
  while (C.length % 7) C.push('<td></td>'); let rows = ''; for (let i = 0; i < C.length; i += 7) rows += `<tr>${C.slice(i, i + 7).join('')}</tr>`;
  const u = used.size ? [...used] : [...new Set(plan)]; print(`<h1>${t('app')} · ${esc(title)}</h1><table class="m"><thead><tr>${[...Array(7)].map((_, i) => `<th>${esc(fmt(new Date(2024, 0, 7 + f + i), { weekday: 'short' }))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>${det ? `<h2>${t('exdone')}</h2><table class="a"><tbody>${det}</tbody></table>` : ''}<h2>${t('prhead')}</h2><table class="a"><tbody>${u.map(x => `<tr><td><b>${esc(ex(x).n)}</b><br>${esc(mus(BY[x]))}</td><td>${esc(ex(x).d)}</td></tr>`).join('')}</tbody></table>`, `${t('app')} ${iso(view).slice(0, 7)}`);
}
function pprog() { const a = all(), r = Object.entries(S.rec); print(`<h1>${t('app')} · ${t('prog')} · ${esc(fmt(new Date(), { dateStyle: 'long' }))}</h1>${stats(a)}<h2>${t('cmin')} (${t(range === 7 ? 'r7' : range === 30 ? 'r30' : 'r12')})</h2>${bars()}<h2>${t('cwei')}</h2>${weight()}<h2>${t('ctop')}</h2>${top5(a)}${r.length ? `<h2>${t('rec')}</h2><p>${r.map(([e, n]) => `${esc(ex(e).n)}: <b>${num(n)} ${t(['plank', 'hang'].includes(e) ? 'sec' : 'reps')}</b>`).join(' · ')}</p>` : ''}`, `${t('app')} ${t('prog')} ${today()}`) }

// ---------- akcje ----------
const pw = (n = 'p', ac = 'new-password') => `<input type="password" name="${n}" autocomplete="${ac}" placeholder="${t('pinph')}" aria-label="${t('pinph')}">`;
const act = {
  go2: v => { location.hash = v }, go, shuffle() { replan(); draw(true) }, show: v => { if (!usable(v)) return paywall(); show(v); if (innerHeight > innerWidth) $('#panel').focus({ preventScroll: true }) },
  kit: v => { if (v !== 'body' && !full()) return paywall(); S.set.kit = v; replan(); save(); draw(true); show(plan.find(i => BY[i].kit === v && (v !== 'body' || i !== 'march')) || 'squat') }, film: () => film(),
  gear: v => { S.set.gear[v] = !S.set.gear[v]; replan(); save(); draw(true) }, set: (v, k) => { S.set[k] = k === 'level' ? +v : v; if (k === 'level' || k === 'focus') replan(); save(); apply(); draw(true) },
  swap: v => { const e = BY[plan[v]], L = S.set.level, G = S.set.gear, o = EX.filter(x => (x.kit === e.kit || S.set.kit === 'str' && x.cat === 's' && e.cat === 's') && (!['body', 'str'].includes(e.kit) || x.cat === e.cat || 'ws'.includes(e.cat) && x.cat === e.cat) && (full() ? L >= x.lo && L <= x.hi && (!x.eq || G[x.eq === 'low' ? 'bar' : x.eq]) : FREE.includes(x.id))); if (o.length) plan[v] = o[(o.findIndex(x => x.id === e.id) + 1) % o.length].id; draw(true); show(plan[v]) },
  day: v => { if (!vis(v)) return paywall(); sel = v; draw(true) }, mon: v => { view = new Date(view.getFullYear(), view.getMonth() + +v, 1); draw(true) }, now: () => { sel = today(); view = new Date(); draw(true) },
  aex: () => { const v = $('#addex').value; if (v) { day(sel).ex[v] = { n: 0, done: sel <= today() }; save(); draw(true) } }, dex: v => { delete day(sel).ex[v]; save(); draw(true) }, pcal, pprog, range: v => { range = +v; draw(true) },
  food: () => { const n = $('#fn').value.trim(), k = Math.round(+$('#fk').value); if (!(k > 0 && k < 1e4)) return $('#fk').focus(); if (!full() && peek(today()).food.length) return paywall(); day(today()).food.push({ n: n || t('meal'), k }); save(); draw(true); $('#fn').focus() }, dfood: v => { day(today()).food.splice(v, 1); save(); draw(true) }, water: v => { const d = day(today()); d.water = d.water === +v ? v - 1 : +v; save(); draw(true) },
  uselim: () => { const k = bmr(); if (k) { S.set.limit = k; save(); draw(true) } }, inst: async () => { await installEv.prompt(); installEv = null; draw(true) },
  pprev: () => { log(); step(P.phase === 'ready' ? 0 : P.i - 1) }, pnext: () => { log(); step(P.phase === 'ready' ? 0 : P.i + 1) }, ppause: () => pause(), pend: () => finish(false),
  async pin() { const r = await ask({ title: t('pinset'), text: t('pinn'), fields: pw() }); if (!r) return; if (weak(r.p)) return tell(t('pinset'), t('strong')); await V.setPin(r.p, S); draw(true) }, async pinoff() { await V.setPin(null, S); draw(true) }, lock: () => lock(),
  async exp() { const r = await ask({ title: t('exp'), text: t('pinn'), fields: pw() }); if (!r) return; if (weak(r.p)) return tell(t('exp'), t('strong')); file(`sweat-it-out-${today()}.json`, await V.backup(r.p, { ...S, acc: undefined, lic: undefined }), 'application/json') },
  async imp() { const r = await ask({ title: t('imp'), text: t('impq'), fields: `<label>${t('file')}<input type="file" name="f" accept=".json,application/json"></label>${pw('p', 'off')}` }); if (!r) return; try { const q = fix(await V.restore(r.p, await r.f.text())); q.lic = S.lic; q.acc = S.acc; S = q } catch { return tell(t('imp'), t('impbad')) } save(); apply(); replan(); draw() },
  upd: () => update(true),
  filmx: () => filmEnd(), filmgo: () => filmEnd('plans'), filmhome: () => filmEnd('train'),
  async pay(v) { if (!enforced) return tell(t('plans'), t('enopay')); const bs = document.querySelectorAll('[data-a=pay]'); bs.forEach(b => b.disabled = true); try { location.href = (await call('buy', { plan: v, to: N ? 'app' : 'web' }, S.acc.token)).url } catch (e) { tell(t('plans'), e.message === 'nopay' ? t('enopay') : emsg(e)) } finally { setTimeout(() => bs.forEach(b => b.disabled = false), 1500) } },
  async chpw() { const r = await ask({ title: t('chpw'), fields: `<label>${t('oldpw')}<input type="password" name="o" autocomplete="current-password"></label><label>${t('newpw')}<input type="password" name="p" autocomplete="new-password"></label>` }); if (!r) return; if (weak(r.p, S.acc.email)) return tell(t('chpw'), t('strong')); try { await call('password', { old: await kdf(S.acc.email, r.o), pass: await kdf(S.acc.email, r.p) }, S.acc.token); tell(t('chpw'), t('chpwok')) } catch (e) { tell(t('chpw'), emsg(e)) } },
  async logout() { const k = S.acc.token, em = S.acc.email; S.acc = { ...DEF.acc }; plan0 = null; await save(true); gate('login', '', em); call('logout', {}, k).catch(() => 0) },
  async delacc() { const r = await ask({ title: t('delacc'), text: t('delaccn'), ok: t('delacc'), fields: `<label>${t('oldpw')}<input type="password" name="o" autocomplete="current-password"></label>` }); if (!r) return; try { await call('remove', { pass: await kdf(S.acc.email, r.o) }, S.acc.token); S.acc = { ...DEF.acc }; plan0 = null; await save(true); gate() } catch (e) { tell(t('delacc'), emsg(e)) } },
  async wipe() { if (await ask({ title: t('wipe'), text: t('wipeq'), ok: t('del') })) { await V.wipe(); S = null; location.reload() } }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act[b.dataset.a]?.(b.dataset.v, b.dataset.k) });
const inp = { note: v => { day(sel).note = v }, kg: v => { const d = day(sel); +v >= 20 && +v <= 400 ? d.kg = +v : delete d.kg }, rec: (v, k) => { +v > 0 ? S.rec[k] = +v : delete S.rec[k] } };
const chg = { done: (v, k, el) => { day(sel).ex[k].done = el.checked; draw(true) }, sw: (v, k, el) => { S.set[k] = el.checked; if (k === 'sound') { audio(); gong() } }, lang: v => { S.set.lang = v; apply(); draw(true) }, limit: v => { S.set.limit = Math.min(6000, Math.max(1200, Math.round(+v) || 2000)); draw(true) }, wgoal: v => { S.set.wgoal = Math.min(14, Math.max(1, Math.round(+v) || 3)); draw(true) } };
document.addEventListener('input', e => { const { i, k } = e.target.dataset; if (inp[i]) { inp[i](e.target.value, k); save() } if (e.target.id?.startsWith('b-')) { calc(); save() } });
document.addEventListener('change', e => { const { i, k } = e.target.dataset; if (chg[i]) { chg[i](e.target.value, k, e.target); save() } });
document.addEventListener('keydown', e => { if (fm && e.key === 'Escape') filmEnd(); else if (P && !$('#dlg').open) { if (e.code === 'Space') { e.preventDefault(); pause() } else if (e.key === 'ArrowRight') act.pnext(); else if (e.key === 'ArrowLeft') act.pprev(); else if (e.key === 'Escape') act.pend() } else if (e.key === 'Enter' && e.target.id === 'fk') act.food() });
addEventListener('hashchange', () => { if (!S || P) return; if (fm) filmEnd(); const h = location.hash.slice(1); scr = scrs[h] ? h : 'train'; draw() }); addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; if (scr === 'set' && S) draw(true) }); addEventListener('languagechange', () => { if (S && !P) { apply(); draw(true) } });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => S && theme());
window.kalBack = () => { if ($('#dlg').open) { $('#dlg').close(); return true } if (fm) { filmEnd(); return true } if (P) { act.pend(); return true } if (scr !== 'train') { location.hash = 'train'; return true } return false }; // przycisk Wstecz w Androidzie

// ---------- start ----------
async function lock() {
  if (S) { await save(true); S = null } V.forget(); if (!$('#panel')) return; $('#panel').innerHTML = $('#print').innerHTML = ''; const L = $('#lock'); L.hidden = false; if (stage) stage.on = false;
  L.innerHTML = `<h1>${t('app')}</h1><form><input type="password" id="pin" autocomplete="current-password" placeholder="${t('pinph').split(' (')[0]}" aria-label="${t('pinph')}"><button class="pri">${t('unlock')}</button><p id="lm" role="alert"></p></form><button data-a="wipe" style="background:none;color:#dfe8ee">${t('wipe')}</button>`; $('#pin').focus();
  L.querySelector('form').onsubmit = async e => { e.preventDefault(); const w = await V.wait(); if (w) return $('#lm').textContent = `${t('waitn')} ${Math.ceil(w / 1000)} s`; const b = L.querySelector('.pri'); b.disabled = true; const o = await V.unlock($('#pin').value); b.disabled = false; $('#pin').value = ''; if (!o) return $('#lm').textContent = t('badpin'); L.hidden = true; L.innerHTML = ''; begin(o) };
}
async function begin(o) {
  const s = fix(o), T = Date.now(); s.lic.id ||= newId(); s.lic.seen = Math.max(s.lic.seen, T); plan0 = enforced && s.acc.license ? await verify(s.acc.license, s.lic.id) : null; S = s; save(true, true);
  setLang(S.set.lang); sel = today(); view = new Date(); replan(); const h = location.hash.slice(1); scr = scrs[h] ? h : 'train'; draw();
  if (!stage) try { stage = new Stage($('#cv')); stage.onsize = () => { resInfo(); cover() } } catch (e) { console.error(e) } // bez WebGL aplikacja działa dalej, tylko bez 3D
  apply(); show('squat'); draw(); window.kal = { get stage() { return stage } };
  if (S.acc.until <= Date.now()) S.acc.token = ''; // zapamiętanie wygasa po 30 dniach, także offline
  if (enforced) S.acc.token && plan0 ? Promise.race([sync(), new Promise(r => setTimeout(r, 2500))]).then(() => { intro(); setTimeout(wishes, 1500) }) : pend() ? code(S.pend.id, S.pend.email, 'reg') : gate(); // najpierw świeży stan konta, żeby po wpłacie film się nie włączył
}
setLang('auto');
if (window.claude?.use) claude.use('downloads').then(d => { web = d; if (S) draw(true) });
// ---------- aktualizacje: nowa wersja działa dopiero po potwierdzeniu ----------
let reg = null, asking = false; const swMsg = m => new Promise(r => { const w = reg?.active; if (!w) return r(false); const c = new MessageChannel(); c.port1.onmessage = e => r(e.data); w.postMessage(m, [c.port2]); setTimeout(() => r(false), 4000) });
const later = v => { try { return v ? localStorage.setItem('kal-later', v) : +localStorage.getItem('kal-later') || 0 } catch { return 0 } };
async function update(manual) {
  if (fm) return; if (N) return N.checkUpdate?.(!!manual); if (!reg || asking || P || fm || $('#dlg').open || !$('#lock').hidden) return; asking = true;
  try {
    if (manual) { await reg.update().catch(() => 0); for (let i = 0; i < 40 && (reg.installing || reg.waiting); i++) await new Promise(r => setTimeout(r, 250)) }
    const nw = await swMsg('ASK'); if (!nw) { if (manual) await tell(t('updc'), t('updno')); return } if (!manual && Date.now() < later() || P || $('#dlg').open) return;
    if (await ask({ title: t('upd'), text: `${t('ver')} ${nw.v || ''}. ${(lang === 'pl' ? nw.pl : nw.en) || ''} ${t('updn')}`, ok: t('confirm') })) { await save(true, true); await swMsg('GO'); location.reload() } else later(Date.now() + DAY);
  } finally { asking = false }
}
if (!window.claude && !N && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; setTimeout(update, 3000); setInterval(() => r.update().catch(() => 0), 36e5); navigator.serviceWorker.addEventListener('controllerchange', () => setTimeout(update, 500)) }).catch(() => { });
if (N) setTimeout(update, 4000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (reg) reg.update().then(() => setTimeout(update, 3000), () => 0); else if (N && !P) update() } });
navigator.storage?.persist?.().catch(() => { });
V.boot().then(r => r.locked ? lock() : begin(r.data)).catch(e => { console.error(e); B.textContent = 'Error: ' + e.message });
