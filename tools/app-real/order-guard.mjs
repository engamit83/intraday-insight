// order-guard.mjs - the safety check in front of any future order (APP-BUILD steps 7 + 8, design decided by Amit 28 Dec 18:48).
// PAPER ONLY: this file has no broker connection and cannot place an order. It only answers "paper, real or blocked, and why".
// NOT used by the live engine. Any doubt (missing limit, unreadable date, unknown day result) means NOT real.
const num = (v) => typeof v === 'number' && Number.isFinite(v)
export const istDay = (ms) => new Date(ms + 330 * 60_000).toISOString().slice(0, 10)

/**
 * prefs  { max_loss_rs, max_trades, max_capital_rs, real_on_date, stopped_on }  (row of v0_trading_prefs)
 * today  { netRs, trades, capitalInUse }  real-money totals of the day so far (netRs includes open trades)
 * order  { kind: 'entry' | 'exit', qty, price }
 */
export function decideOrder({ now, prefs, today, order }) {
  const day = istDay(now)
  // the switch is a DATE: yesterday's date means OFF, so it resets by itself every morning
  if (!prefs || prefs.real_on_date !== day) return { mode: 'paper', why: 'real-money switch is off today' }
  if (!order || !num(order.qty) || !num(order.price) || order.qty <= 0 || order.price <= 0 || !Number.isInteger(order.qty)) return { mode: 'blocked', why: 'bad order' }
  if (order.kind === 'exit') return { mode: 'real', why: 'closing a position is always allowed' } // STOP and limits must never trap an open position
  if (order.kind !== 'entry') return { mode: 'blocked', why: 'unknown order kind' }
  if (prefs.stopped_on === day) return { mode: 'blocked', why: 'STOP was pressed today' }
  if (![prefs.max_loss_rs, prefs.max_trades, prefs.max_capital_rs].every((v) => num(v) && v > 0)) return { mode: 'blocked', why: 'daily limits are not all set' }
  if (!today || ![today.netRs, today.trades, today.capitalInUse].every(num)) return { mode: 'blocked', why: 'the day so far is unknown' }
  if (today.netRs <= -prefs.max_loss_rs) return { mode: 'blocked', why: 'daily loss limit reached' }
  if (today.trades >= prefs.max_trades) return { mode: 'blocked', why: 'daily trade limit reached' }
  if (today.capitalInUse + order.qty * order.price > prefs.max_capital_rs) return { mode: 'blocked', why: 'capital limit would be passed' }
  return { mode: 'real', why: 'all checks passed' }
}
