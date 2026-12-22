// Cennik wspólny dla aplikacji i serwera (server/worker.js też importuje ten plik). Kwoty w pensach.
export const CURRENCY = 'GBP';
export const PLANS = { d30: { days: 30, price: 200 }, m3: { months: 3, price: 400 }, m6: { months: 6, price: 600 }, m12: { months: 12, price: 800 } };
// Promocja noworoczna: co roku 7 ostatnich dni roku (25–31 grudnia, czas brytyjski), 50% taniej. Zwraca nowy rok albo 0.
export function promo(now) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now).map(x => [x.type, +x.value]));
  return p.month === 12 && p.day >= 25 ? p.year + 1 : 0;
}
export const price = (id, now) => promo(now) ? PLANS[id].price / 2 : PLANS[id].price;
export function extend(from, id) { // miesiące kalendarzowe: 31 stycznia + 3 miesiące = 30 kwietnia
  const p = PLANS[id]; if (p.days) return from + p.days * 864e5;
  const d = new Date(from), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + p.months); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return +d;
}
