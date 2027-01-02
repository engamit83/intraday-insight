import { supabase } from "@/integrations/supabase/client";

// V0 live paper data sent by the laptop (tables v0_days / v0_trades, owner 28 Dec). Shared by Dashboard, Live Trades, Performance.
export type V0Pick = { sym: string; dir: string; why?: string };
export type V0Day = { day: string; status: string | null; picks: V0Pick[]; net_rs: number; open_count: number; closed_count: number; updated_at: string };
export type V0Trade = { id: string; day: string; symbol: string; dir: string; reentry: boolean; entry: number | null; entry_time: string | null; exit: number | null;
  exit_time: string | null; reason: string | null; net_rs: number | null; last_price: number | null; is_open: boolean; qty: number | null };

export async function loadDays(limit = 400): Promise<V0Day[]> {
  const { data, error } = await supabase.from("v0_days" as never).select("*").order("day", { ascending: false }).limit(limit);
  if (error) throw new Error(error.message);
  return ((data ?? []) as unknown as V0Day[]).map((d) => ({ ...d, net_rs: Number(d.net_rs || 0) }));
}
export async function loadTrades(day?: string): Promise<V0Trade[]> {
  let q = supabase.from("v0_trades" as never).select("*").order("entry_time", { ascending: true });
  if (day) q = q.eq("day", day);
  const { data, error } = await q.limit(2000);
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as V0Trade[];
}
export const hm = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }) : "-");
export const rs = (v: number | null | undefined) => (v == null ? "-" : `${v >= 0 ? "+" : ""}${Math.round(v).toLocaleString("en-IN")}`);
export const tone = (v: number | null | undefined) => (v == null ? "text-muted-foreground" : v >= 0 ? "text-bullish" : "text-bearish");
export const dayLabel = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

// days with trades only count for losing-day stats; a day with 0 trades is neither win nor loss
export function streakNoLoss(days: V0Day[]): number {
  let n = 0;
  for (const d of days) { if (d.closed_count === 0 && d.open_count === 0) continue; if (d.net_rs < 0) break; n++; }
  return n;
}

// Why a picked stock was (not) traded. The laptop sends the live engine's own reason; entries are possible until 10:15 IST.
const WHY: Record<string, string> = { traded: "Traded", market: "Market against", trap: "Trap filter", circuit: "Too close to circuit limit", other: "Stopped by another rule" };
export function pickReason(p: V0Pick, day: string, updatedAt: string, now = Date.now()): string | null {
  if (!p.why) return null; // days before 1 Jan 2027: the reason was not sent
  if (p.why !== "none") return WHY[p.why] ?? null;
  const end = Date.parse(`${day}T10:15:00+05:30`);
  if (now < end) return "Waiting for the break";
  return Date.parse(updatedAt) >= end ? "No break by 10:15" : "Not known (laptop stopped sending)";
}

// 2 Jan: old numbers must never look live. Says so while the market is open and the laptop is silent, and afterwards when its last report came before the 15:15 square-off.
export function staleNote(day: string, updatedAt: string, now = Date.now()): string | null {
  const at = (t: string) => Date.parse(`${day}T${t}:00+05:30`), upd = Date.parse(updatedAt);
  if (now >= at("09:25") && now <= at("15:30")) return now - upd > 6 * 60_000 ? `No news from the laptop since ${hm(updatedAt)}. Prices and open trades here are old.` : null;
  return now > at("15:30") && upd < at("15:15") ? `The laptop's last report was at ${hm(updatedAt)}. This day may be incomplete.` : null;
}
