// Market clock + feed light (no network, so it can be tested at any time). Added 2 Jan: the light showed a red "OFF" on holidays and every morning 09:15-09:25.
// NSE weekday holidays: the same list as supabase/functions/v0-watch/rules.ts (a test compares the two). 2027: NSE circular CMTR78111.
export const HOLIDAYS = new Set(["2026-12-25", "2027-01-26", "2027-03-10", "2027-03-22", "2027-03-26", "2027-04-14", "2027-04-15", "2027-04-19", "2027-05-17", "2027-06-16", "2027-10-29"]);

export function isMarketOpenNow(now = Date.now()): boolean {
  const d = new Date(now + 330 * 60_000), day = d.getUTCDay(), min = d.getUTCHours() * 60 + d.getUTCMinutes();
  return day >= 1 && day <= 5 && !HOLIDAYS.has(d.toISOString().slice(0, 10)) && min >= 555 && min < 930;
}
// live = the laptop posted in the last 3 minutes; waiting = before 09:25, because its first post of the day comes only after the 09:20 picks
export function feedState(now: number, lastPostAt: string | null): "live" | "waiting" | "off" | "closed" {
  if (!isMarketOpenNow(now)) return "closed";
  if (lastPostAt && now - Date.parse(lastPostAt) < 3 * 60_000) return "live";
  const d = new Date(now + 330 * 60_000);
  return d.getUTCHours() * 60 + d.getUTCMinutes() < 565 ? "waiting" : "off";
}
