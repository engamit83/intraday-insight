import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { pickReason, staleNote, type V0Pick } from "@/lib/v0";

// Today's LIVE V0 paper trades, sent by the laptop (owner 28 Dec 18:14: check the trades from the phone). Real data only.
type Day = { day: string; status: string | null; picks: V0Pick[]; net_rs: number; open_count: number; closed_count: number; updated_at: string };
type Trade = { id: string; symbol: string; dir: string; reentry: boolean; entry: number | null; entry_time: string | null; exit: number | null;
  exit_time: string | null; reason: string | null; net_rs: number | null; last_price: number | null; is_open: boolean; qty: number | null };

const hm = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }) : "-");
const rs = (v: number | null | undefined) => (v == null ? "-" : `${v >= 0 ? "+" : ""}${Math.round(v).toLocaleString("en-IN")}`);
const tone = (v: number | null | undefined) => (v == null ? "text-muted-foreground" : v >= 0 ? "text-bullish" : "text-bearish");

export default function TodayTrades() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase.from("v0_days" as never).select("*").order("day", { ascending: false }).limit(30);
      if (error) { setErr(error.message); return; }
      const d = (data ?? []) as unknown as Day[];
      setDays(d);
      setSel((s) => s ?? d[0]?.day ?? null);
    };
    load();
    const t = setInterval(load, 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!sel) return;
    const load = async () => {
      const { data } = await supabase.from("v0_trades" as never).select("*").eq("day", sel).order("entry_time", { ascending: true });
      setTrades(((data ?? []) as unknown) as Trade[]);
    };
    load();
    const t = setInterval(load, 60_000);
    return () => clearInterval(t);
  }, [sel]);

  const day = days?.find((d) => d.day === sel);
  const stale = day ? staleNote(day.day, day.updated_at) : null;
  const total = (days ?? []).reduce((s, d) => s + Number(d.net_rs || 0), 0);

  return (
    <MainLayout>
      <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4">Live paper trades (V0)</h1>
      {err && <p className="text-bearish text-sm">Could not load: {err}</p>}
      {!days && !err && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
      {days && days.length === 0 && <p className="text-muted-foreground text-sm">No trades sent yet. The laptop sends them during market hours.</p>}
      {days && days.length > 0 && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
            {days.map((d) => (
              <button key={d.day} onClick={() => setSel(d.day)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs border ${d.day === sel ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                {new Date(d.day).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}<br />
                <span className={tone(Number(d.net_rs))}>{rs(Number(d.net_rs))}</span>
              </button>
            ))}
          </div>
          {day && (
            <div className="glass-card rounded-xl p-4 mb-4 grid grid-cols-3 gap-2 text-center">
              <div><p className="text-xs text-muted-foreground">Day result</p><p className={`text-lg font-bold ${tone(Number(day.net_rs))}`}>{rs(Number(day.net_rs))}</p></div>
              <div><p className="text-xs text-muted-foreground">Closed / open</p><p className="text-lg font-bold text-foreground">{day.closed_count} / {day.open_count}</p></div>
              <div><p className="text-xs text-muted-foreground">Last {days.length} days</p><p className={`text-lg font-bold ${tone(total)}`}>{rs(total)}</p></div>
              <p className="col-span-3 text-xs text-muted-foreground">Updated {hm(day.updated_at)}</p>
            </div>
          )}
          {stale && <p role="alert" className="mb-4 rounded-lg border border-bearish/40 bg-bearish/10 p-3 text-sm text-bearish">{stale}</p>}
          <div className="space-y-2">
            {trades.length === 0 && <p className="text-muted-foreground text-sm">No trades on this day. The stocks watched are listed below.</p>}
            {trades.map((t) => (
              <div key={t.id} className="glass-card rounded-lg p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{t.symbol} <span className={t.dir === "BUY" ? "text-bullish" : "text-bearish"}>{t.dir}</span>{t.reentry ? <span className="text-xs text-muted-foreground"> re-entry</span> : null}</p>
                  <p className="text-xs text-muted-foreground">in {hm(t.entry_time)} @ {t.entry ?? "-"} · {t.is_open ? `open, ${stale ? "last seen" : "now"} ${t.last_price ?? "-"}` : `out ${hm(t.exit_time)} @ ${t.exit ?? "-"} (${t.reason ?? ""})`}</p>
                </div>
                <p className={`text-base font-bold shrink-0 ${t.is_open ? "text-muted-foreground" : tone(t.net_rs)}`}>{t.is_open ? "open" : rs(t.net_rs)}</p>
              </div>
            ))}
          </div>
          {day && (
            <div className="glass-card rounded-xl p-4 mt-4">
              <h2 className="font-semibold text-foreground mb-2">Stocks picked at 09:20</h2>
              {day.picks.length === 0 && <p className="text-sm text-muted-foreground">{day.status?.startsWith("skipped") ? "None: the feed started after 09:15." : "None."}</p>}
              {day.picks.map((p) => (
                <div key={p.sym} className="flex justify-between gap-2 text-sm py-1.5 border-b border-border last:border-0">
                  <span className="text-foreground truncate min-w-0">{p.sym} <span className={p.dir === "BUY" ? "text-bullish" : "text-bearish"}>{p.dir}</span></span>
                  <span className="text-muted-foreground text-right shrink-0">{pickReason(p, day.day, day.updated_at) ?? ""}</span>
                </div>))}
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-4">Paper trades only - no real orders. Updates every minute while the market is open.</p>
        </>
      )}
    </MainLayout>
  );
}
