// Pure decision for v0-watch (no network), so it can be tested at any clock time.
export type DayRow = { updated_at: string; net_rs: number | null; open_count: number | null; closed_count: number | null; picks?: { why?: string }[] | null }
export type Alert = { key: string; text: string; everyMin: number }
// NSE weekday holidays. Add new years here AND in the laptop's data\nse-holidays.json.
export const HOLIDAYS = new Set([ // 2027: NSE circular CMTR78111 (22 Dec 2026)
  '2026-12-25', '2027-01-26', '2027-03-10', '2027-03-22', '2027-03-26', '2027-04-14', '2027-04-15', '2027-04-19', '2027-05-17', '2027-06-16', '2027-10-29'])

// 31 Dec: a day without trades says why, in the engine's own reasons (nothing is added when the laptop sent no reasons)
const WORDS: [string, string][] = [['market', 'market against'], ['trap', 'trap filter'], ['circuit', 'circuit limit'], ['none', 'no break'], ['other', 'other rule']]
export function whyNoTrade(picks?: { why?: string }[] | null): string {
  if (!picks?.length || !picks.every((p) => p.why)) return ''
  return ` ${picks.length} stocks picked: ${WORDS.map(([k, w]) => [picks.filter((p) => p.why === k).length, w]).filter(([c]) => c).map(([c, w]) => `${c} ${w}`).join(', ')}.`
}

// 2 Jan: an outage alert also says which paper trades are open, because nobody watches their stops meanwhile (1 Jan: FORCEMOT was open for 15 blind minutes)
const names = (open: string[]) => `${open.length} paper trade${open.length === 1 ? '' : 's'} open (${open.join(', ')})`
const hm = (ms: number) => new Date(ms + 330 * 60_000).toISOString().slice(11, 16)

// open = symbols of today's open trades; null = could not be read, then the alert says nothing about them
// offAt / backAt = when today's last 'feed off' / 'feed back' message was sent (null = none today)
export function decide(i: { now: number; savedAt: number | null; dayRow: DayRow | null; loginUrl: string; offAt?: number | null; backAt?: number | null; open?: string[] | null }): Alert | null {
  const ist = new Date(i.now + 330 * 60_000), day = ist.toISOString().slice(0, 10), wd = ist.getUTCDay()
  if (wd === 0 || wd === 6 || HOLIDAYS.has(day)) return null
  const m = ist.getUTCHours() * 60 + ist.getUTCMinutes()
  const six = Date.parse(`${day}T06:00:00+05:30`) // Zerodha cancels every login at 06:00
  const loggedIn = i.savedAt !== null && i.savedAt >= six
  if (m >= 510 && m < 555) return loggedIn ? null
    : { key: `kite-off-${day}`, everyMin: 20, text: `⚠️ Zerodha is NOT logged in today. Log in before 09:10: ${i.loginUrl}` }
  // from 09:25, not 09:20: the laptop's first post comes only after the 09:20 picks (false alert on 29 Dec 09:20)
  if (m >= 565 && m <= 925) {
    const age = i.dayRow ? (i.now - Date.parse(i.dayRow.updated_at)) / 60_000 : null
    if (age !== null && age <= 6) {
      if (!i.offAt || (i.backAt && i.backAt > i.offAt) || age > 3) return null // 'back' only on a really fresh update
      return { key: `feed-back-${day}`, everyMin: 4, text: `✅ Price feed is back. The laptop is sending again.${i.open ? (i.open.length ? ` Still ${names(i.open)}.` : ' No paper trade is open.') : ''}` }
    }
    return { key: `feed-off-${day}`, everyMin: 30, text: `⚠️ Price feed is OFF${age !== null ? ` (nothing from the laptop for ${Math.round(age)} min)` : ' (nothing from the laptop today)'}. `
      + (i.open?.length ? `${names(i.open)}: stops are not watched until the feed is back. ` : '')
      + (loggedIn ? 'Zerodha login is OK: check that the laptop is on and online.' : `Zerodha is not logged in from the app: ${i.loginUrl}`) }
  }
  if (m >= 940 && m <= 960 && i.dayRow) {
    const n = Math.round(i.dayRow.net_rs ?? 0), c = i.dayRow.closed_count ?? 0, o = i.dayRow.open_count ?? 0
    const last = Date.parse(i.dayRow.updated_at), early = last < Date.parse(`${day}T15:15:00+05:30`)
    const note = early ? ` Last report from the laptop was at ${hm(last)}, so this may be incomplete.` : i.offAt ? ' The price feed was off for a while today.' : ''
    return { key: `day-result-${day}`, everyMin: 600, text: (c + o === 0 ? `📄 Today: no paper trades.${whyNoTrade(i.dayRow.picks)}` : `${n >= 0 ? '✅' : '🔻'} Today: ${n >= 0 ? '+' : '-'}₹${Math.abs(n).toLocaleString('en-IN')} net, ${c} closed trade${c === 1 ? '' : 's'}${o ? `, ${o} still open` : ''} (paper money)`) + note }
  }
  return null
}
