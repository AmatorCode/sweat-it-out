// Baza ćwiczeń. Mięśnie: 0 klatka 1 plecy 2 barki 3 ramiona 4 brzuch 5 pośladki 6 uda 7 łydki
// [id, kategoria, mięśnie, poziom od, poziom do, MET, sprzęt]
// kategorie: w rozgrzewka, p pchanie, l przyciąganie, n nogi, c brzuch, k kondycja, s rozciąganie
export const EX = [
  ['march', 'w', [6, 5], 1, 3, 3.5], ['jacks', 'w', [6, 7, 2], 1, 3, 7], ['arms', 'w', [2], 1, 3, 2.8], ['highknees', 'k', [6, 4, 7], 2, 3, 8],
  ['kneepush', 'p', [0, 3, 2], 1, 1, 3.8], ['pushup', 'p', [0, 3, 2], 2, 3, 5], ['diamond', 'p', [3, 0], 3, 3, 6], ['pike', 'p', [2, 3], 2, 3, 5.5],
  ['archer', 'p', [0, 3], 3, 3, 6.5], ['dips', 'p', [3, 0, 2], 1, 2, 4.5, 'chair'], ['handstand', 'p', [2, 3, 4], 3, 3, 5],
  ['squat', 'n', [6, 5], 1, 2, 5], ['jumpsquat', 'n', [6, 5, 7], 2, 3, 8], ['lunge', 'n', [6, 5], 1, 2, 5], ['jumplunge', 'n', [6, 5, 7], 3, 3, 8.5],
  ['cossack', 'n', [6, 5], 2, 3, 5.5], ['pistol', 'n', [6, 5], 3, 3, 6.5], ['calf', 'n', [7], 1, 2, 3], ['bridge', 'n', [5, 6], 1, 1, 3.5], ['bridge1', 'n', [5, 6, 4], 2, 3, 4.2],
  ['plank', 'c', [4, 2], 1, 2, 3.5], ['sideplank', 'c', [4, 2], 2, 3, 4], ['hollow', 'c', [4], 2, 3, 4], ['crunch', 'c', [4], 1, 2, 3.8], ['legraise', 'c', [4, 6], 2, 3, 4],
  ['bicycle', 'c', [4, 6], 2, 3, 5], ['climber', 'k', [4, 2, 6], 1, 3, 8], ['taps', 'c', [4, 2, 0], 2, 3, 4.5], ['bear', 'c', [4, 6, 2], 1, 2, 4], ['lsit', 'c', [4, 3, 6], 3, 3, 5, 'par'],
  ['superman', 'l', [1, 5], 1, 3, 3.5], ['birddog', 'l', [1, 5, 4], 1, 2, 3], ['burpee', 'k', [0, 6, 4, 7], 2, 3, 9],
  ['hang', 'l', [1, 3], 1, 1, 3, 'bar'], ['row', 'l', [1, 3], 1, 2, 5, 'low'], ['chinup', 'l', [3, 1], 2, 3, 7, 'bar'], ['pullup', 'l', [1, 3], 2, 3, 7.5, 'bar'],
  ['kneeraise', 'c', [4], 2, 2, 5, 'bar'], ['hanglegs', 'c', [4, 6], 3, 3, 6, 'bar'],
  ['fold', 's', [6, 7], 1, 3, 2.3], ['cobra', 's', [4, 0], 1, 3, 2.3], ['child', 's', [1, 2], 1, 3, 2.3], ['quad', 's', [6], 1, 3, 2.3],
  // z przyrządami (tylko pełna wersja): db ciężarki, bb gryf sztangi, rope sznur (skakanka)
  ['dbcurl', 'l', [3], 1, 3, 3.5, 0, 'db'], ['dbpress', 'p', [2, 3], 1, 3, 4, 0, 'db'], ['dblat', 'p', [2], 1, 3, 3.5, 0, 'db'], ['dbrow', 'l', [1, 3], 1, 3, 4, 0, 'db'],
  ['dbsquat', 'n', [6, 5], 1, 3, 5.5, 0, 'db'], ['dblunge', 'n', [6, 5], 2, 3, 5.5, 0, 'db'], ['dbrdl', 'n', [5, 6, 1], 1, 3, 5, 0, 'db'], ['dbfloor', 'p', [0, 3, 2], 1, 3, 4, 0, 'db'],
  ['bbsquat', 'n', [6, 5, 4], 1, 3, 6, 0, 'bb'], ['bbdead', 'n', [5, 1, 6], 1, 3, 6, 0, 'bb'], ['bbrow', 'l', [1, 3], 1, 3, 5, 0, 'bb'], ['bbpress', 'p', [2, 3, 4], 1, 3, 5, 0, 'bb'],
  ['bbcurl', 'l', [3], 1, 3, 4, 0, 'bb'], ['bbthrust', 'p', [6, 2, 3], 2, 3, 8, 0, 'bb'], ['bblunge', 'n', [6, 5], 2, 3, 6, 0, 'bb'],
  ['rope', 'k', [7, 6, 2], 1, 3, 9, 0, 'rope'], ['ropealt', 'k', [7, 6], 1, 3, 9, 0, 'rope'], ['ropehigh', 'k', [6, 4, 7], 2, 3, 11, 0, 'rope'], ['ropeside', 'k', [7, 6], 1, 3, 9.5, 0, 'rope'], ['ropejack', 'k', [7, 6, 5], 2, 3, 10, 0, 'rope'],
  // rozciąganie (tylko pełna wersja)
  ['sneck', 's', [2, 1], 1, 3, 2.3, 0, 'str'], ['sshoulder', 's', [2, 1], 1, 3, 2.3, 0, 'str'], ['stri', 's', [3, 2], 1, 3, 2.3, 0, 'str'], ['schest', 's', [0, 2], 1, 3, 2.3, 0, 'str'], ['sside', 's', [4, 1], 1, 3, 2.3, 0, 'str'], ['scat', 's', [1, 4], 1, 3, 2.3, 0, 'str'], ['sdog', 's', [1, 7, 6], 1, 3, 2.3, 0, 'str'], ['sbutter', 's', [6, 5], 1, 3, 2.3, 0, 'str'], ['sseat', 's', [6, 1], 1, 3, 2.3, 0, 'str'], ['stwist', 's', [1, 4, 5], 1, 3, 2.3, 0, 'str'], ['ship', 's', [6, 5], 1, 3, 2.3, 0, 'str'], ['scalf', 's', [7], 1, 3, 2.3, 0, 'str'], ['sham', 's', [6, 5], 1, 3, 2.3, 0, 'str'], ['sfig', 's', [5, 6], 1, 3, 2.3, 0, 'str'], ['swide', 's', [6, 1], 1, 3, 2.3, 0, 'str'],
].map(([id, cat, mus, lo, hi, met, eq, kit]) => ({ id, cat, mus, lo, hi, met, eq: eq || undefined, kit: kit || 'body' }));
export const KITS = ['body', 'db', 'bb', 'rope', 'str'];
export const BY = Object.fromEntries(EX.map(e => [e.id, e]));

export const SLOT = 30, SLOTS = 30; // 30 zmian po 30 s = 15 minut
const FOCUS = { full: 'nplck', upper: 'plplc', legs: 'nnknc', core: 'ccpcl' };
// 5 ćwiczeń wersji podstawowej (bez sprzętu, na każdy poziom)
export const FREE = ['march', 'squat', 'kneepush', 'plank', 'superman'];
const BASIC = { full: ['squat', 'kneepush', 'plank', 'superman'], upper: ['kneepush', 'superman', 'kneepush', 'plank', 'superman', 'squat'], legs: ['squat', 'plank', 'squat', 'superman', 'squat', 'kneepush'], core: ['plank', 'squat', 'plank', 'superman', 'plank', 'kneepush'] };
export function makePlan(level, focus, gear, full = true, kit = 'body', rnd = Math.random) {
  // wersja podstawowa: też 30 zmian po 30 s, tylko z 5 ćwiczeń
  if (!full) { const r = [0, 3, 4, 5][level]; let k = 0; return Array.from({ length: SLOTS }, (_, i) => i % r === 0 || i === SLOTS - 1 && (i - 1) % r ? 'march' : BASIC[focus][k++ % BASIC[focus].length]) }
  const ok = e => level >= e.lo && level <= e.hi && (!e.eq || gear[e.eq === 'chair' ? 'chair' : e.eq === 'par' ? 'par' : 'bar']);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
  const pool = {}, bag = {};
  for (const c of 'plnck') pool[c] = EX.filter(e => e.kit === 'body' && e.cat === c && ok(e)).map(e => e.id);
  const take = (c, prev) => {
    if (!pool[c].length) c = 'c';
    if (!bag[c]?.length) bag[c] = shuffle([...pool[c]]);
    if (bag[c][0] === prev && bag[c].length > 1) bag[c].push(bag[c].shift());
    return bag[c].shift();
  };
  if (kit === 'str') { // 3 ruchy na rozgrzanie, potem samo rozciąganie wybranej partii
    const A = { upper: [0, 1, 2, 3], legs: [5, 6, 7], core: [1, 4] }[focus], all = EX.filter(e => e.cat === 's' && (!A || A.includes(e.mus[0]))).map(e => e.id), out = ['march', 'arms', 'march']; let b = [];
    while (out.length < SLOTS) { if (!b.length) b = shuffle([...all]); if (b[0] === out.at(-1)) b.push(b.shift()); out.push(b.shift()) } return out;
  }
  // z przyrządami: trzy ćwiczenia z wybranym sprzętem, potem jedno na brzuch bez sprzętu
  const kitAll = EX.filter(e => e.kit === kit && ok(e)), kf = kitAll.filter(e => FOCUS[focus].includes(e.cat)), kp = (kf.length > 1 ? kf : kitAll).map(e => e.id); let kb = [];
  const kitTake = prev => { if (!kb.length) kb = shuffle([...kp]); if (kb[0] === prev && kb.length > 1) kb.push(kb.shift()); return kb.shift() };
  const plan = ['march', 'arms', 'jacks'], rest = [0, 3, 5, 8][level], cyc = FOCUS[focus];
  for (let i = 0, k = 0; i < SLOTS - 6; i++) plan.push((i + 1) % rest === 0 ? 'march' : kit !== 'body' && k++ % 4 !== 3 ? kitTake(plan.at(-1)) : take(kit !== 'body' ? 'c' : cyc[k++ % cyc.length], plan.at(-1)));
  return plan.concat(shuffle(['fold', 'quad', 'cobra', 'child']).slice(0, 2), 'child').map((id, i, a) => i === a.length - 1 && a[i - 1] === 'child' || i === a.length - 1 && a[i - 2] === 'child' ? 'cobra' : id)
    .map((id, i, a) => i === a.length - 1 && a.slice(-3, -1).includes(id) ? ['fold', 'quad'].find(x => !a.slice(-3, -1).includes(x)) || 'child' : id);
}
