// day-book.mjs - two missing pieces around the order desk (APP-BUILD steps 7 + 8). PAPER-TESTED ONLY, not connected to the live engine or to any broker.
//   dayTotals() = "the day so far" that the order guard needs for the daily loss / trades / capital limits, worked out from what was really filled
//   closeOut()  = keeps closing a position until nothing is held, at the newest price each time (one limit order can miss when the price runs away)
const num = (v) => typeof v === 'number' && Number.isFinite(v)
export const COST_PCT = 0.10628 // brokerage + taxes as % of the entry value, same as the live engine

/** state = desk.dump(); prices = { SYM: last price }. Returns null when anything is unclear: the guard then blocks new trades (never exits). */
export function dayTotals({ state, day, prices = {}, mode = 'real', costPct = COST_PCT }) {
  let netRs = 0, trades = 0, capitalInUse = 0
  for (const [id, p] of state) {
    if (!id.startsWith(`${day}|`) || p.mode !== mode || p.state === 'not-filled') continue
    if (p.state === 'check') return null // we do not know what we hold
    trades++
    if (p.state === 'entering') { capitalInUse += p.want * p.price; continue } // on its way: its money is already taken
    const left = p.held - p.out, sg = p.side === 'BUY' ? 1 : -1, px = prices[p.sym]
    if (!num(p.avgIn) || (left && !num(px)) || (p.out && !num(p.avgOut))) return null
    netRs += sg * ((p.out ? (p.avgOut - p.avgIn) * p.out : 0) + (left ? (px - p.avgIn) * left : 0)) - p.avgIn * p.held * costPct / 100
    capitalInUse += left * p.avgIn
  }
  return { netRs: +netRs.toFixed(2), trades, capitalInUse: +capitalInUse.toFixed(2) }
}

/** price() = newest price. Each new try accepts a slightly worse one (stepsPct), so a falling stock is still sold. Never sends while the last order is unclear. */
export async function closeOut(desk, id, { price, stepsPct = [0, 0.05, 0.1, 0.2, 0.5, 1], looks = 5, wait = (ms) => new Promise((r) => setTimeout(r, ms)) }) {
  let p = null
  const look = async () => { p = await desk.recheck(id); for (let i = 0; p?.state === 'check' && i < looks; i++) { await wait(500); p = await desk.recheck(id) } }
  for (const s of stepsPct) {
    await look()
    if (!p || p.state === 'check') break
    if (!['open', 'exit-again'].includes(p.state)) return { ...p, done: true } // closed, or there never was a position
    const px = price()
    if (num(px) && px > 0) p = await desk.exit({ id, price: +(px * (1 + (p.side === 'BUY' ? -s : s) / 100)).toFixed(4) })
    if (p.state === 'closed') return { ...p, done: true }
    await wait(300)
  }
  await look() // the last order may have been filled although its answer was lost
  return p?.state === 'closed' ? { ...p, done: true } : { ...p, done: false, alarm: 'POSITION MAY STILL BE OPEN - close it in the broker app' }
}
