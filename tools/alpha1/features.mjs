// features.mjs - B3: the 09:15 Opportunity Engine features, computed exactly as in the research (tools/research/dec2026/opp_ext.py + opp_prep.py).
// Input: hist = Map(sym -> [{day,o,close,dh,dl,dvol}] sorted by day, PRIOR trading days only, 09:15-15:29 minute bars of each day)
//        today = Map(sym -> official open price of today), day = 'YYYY-MM-DD'
// Output: rows [{sym, gap, gap_atr, rsgap, mktgap, p1, p5, p20, atr, prng1, hi20d, lo20d, to20, rvday1, gap_NIFTY, p1_NIFTY, p5_NIFTY, gap_INDIAVIX, dow}]
// Universe = liquid stocks: 20-day avg turnover >= Rs25 cr and >= 21 prior days (research filter: to20 >= 25, ATR and 10-day volume history present).
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
function stockFeat(h, open) {
  const n = h.length
  if (n < 21 || !(open > 0)) return null
  const last = h[n - 1], c = (k) => h[n - 1 - k].close
  const w20 = h.slice(n - 20)
  const f = {
    gap: (open / last.close - 1) * 100,
    p1: (c(0) / c(1) - 1) * 100,
    p5: n > 5 ? (c(0) / c(5) - 1) * 100 : NaN,
    p20: n > 20 ? (c(0) / c(20) - 1) * 100 : NaN,
    atr: mean(w20.map((r) => (r.dh - r.dl) / r.close * 100)),
    prng1: (last.dh - last.dl) / last.close * 100,
    hi20d: (open / Math.max(...w20.map((r) => r.dh)) - 1) * 100,
    lo20d: (open / Math.min(...w20.map((r) => r.dl)) - 1) * 100,
    to20: mean(w20.map((r) => r.dvol * r.close / 1e7)),
    rvday1: last.dvol / mean(w20.map((r) => r.dvol)),
  }
  f.gap_atr = f.gap / f.atr
  return f
}
export function buildFeatures(hist, today, day, indexSyms = ['NIFTY', 'INDIAVIX']) {
  const dow = (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7          // Monday = 0 (pandas dayofweek)
  const idx = {}
  for (const s of indexSyms) { const h = hist.get(s); if (h && h.length > 5) idx[s] = stockFeat(h.length >= 21 ? h : [...Array(21 - h.length).fill(h[0]), ...h], today.get(s)) }
  const rows = []
  for (const [sym, h] of hist) {
    if (sym.startsWith('NIFTY') || sym === 'INDIAVIX') continue
    const f = stockFeat(h, today.get(sym))
    if (!f || !(f.to20 >= 25)) continue
    rows.push({ sym, ...f })
  }
  const mktgap = mean(rows.map((r) => r.gap))
  for (const r of rows) {
    r.mktgap = mktgap; r.rsgap = r.gap - mktgap; r.dow = dow
    r.gap_NIFTY = idx.NIFTY?.gap ?? NaN; r.p1_NIFTY = idx.NIFTY?.p1 ?? NaN; r.p5_NIFTY = idx.NIFTY?.p5 ?? NaN; r.gap_INDIAVIX = idx.INDIAVIX?.gap ?? NaN
  }
  return rows
}
