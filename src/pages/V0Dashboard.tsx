import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Loader2 } from "lucide-react";
import { useMarketStatus } from "@/hooks/useMarketStatus";
import { loadDays, loadTrades, rs, tone, hm, dayLabel, streakNoLoss, staleNote, type V0Day, type V0Trade } from "@/lib/v0";

// Dashboard = V0 live paper summary (owner 28 Dec 18:41: keep what is useful for V0 paper trading). Real data only.
const KITE_AUTH = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/kite-auth`;

export default function V0Dashboard() {
  const { feed, lastPriceAt } = useMarketStatus();
  const [days, setDays] = useState<V0Day[] | null>(null);
  const [open, setOpen] = useState<V0Trade[]>([]);
  const [kite, setKite] = useState<{ today: boolean; at: string | null } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const d = await loadDays(60); setDays(d);
        if (d[0]) setOpen((await loadTrades(d[0].day)).filter((t) => t.is_open));
      } catch (e) { setErr(String((e as Error).message)); }
      fetch(`${KITE_AUTH}?status=1`).then((r) => r.json()).then((j) => setKite({ today: !!j.logged_in_today, at: j.saved_at })).catch(() => setKite(null));
    };
    load(); const t = setInterval(load, 60_000); return () => clearInterval(t);
  }, []);

  const today = days?.[0];
  const stale = today ? staleNote(today.day, today.updated_at) : null;
  const total = (days ?? []).reduce((s, d) => s + d.net_rs, 0);
  const traded = (days ?? []).filter((d) => d.closed_count + d.open_count > 0);
  const losing = traded.filter((d) => d.net_rs < 0).length;
  const card = "glass-card rounded-xl p-4";
  return (
    <MainLayout>
      <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4">V0 paper trading</h1>
      {err && <p className="text-bearish text-sm mb-3">Could not load: {err}</p>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className={card}><p className="text-xs text-muted-foreground">Feed</p>
          <p className={`text-lg font-bold ${feed === "live" ? "text-bullish" : feed === "off" ? "text-bearish" : "text-muted-foreground"}`}>{feed === null ? "…" : { live: "Live", waiting: "Starts 09:20", off: "OFF", closed: "Off (market closed)" }[feed]}</p>
          <p className="text-xs text-muted-foreground">{lastPriceAt ? `last ${hm(lastPriceAt)}` : "no data yet"}</p></div>
        <div className={card}><p className="text-xs text-muted-foreground">Zerodha login</p>
          {kite ? <p className={`text-lg font-bold ${kite.today ? "text-bullish" : "text-bearish"}`}>{kite.today ? "Today ✓" : "Not today"}</p> : <p className="text-lg text-muted-foreground">…</p>}
          {kite && !kite.today && <Link to="/settings" className="text-xs text-primary">Log in →</Link>}</div>
        <div className={card}><p className="text-xs text-muted-foreground">{today ? `Day ${dayLabel(today.day)}` : "Last day"}</p>
          <p className={`text-lg font-bold ${tone(today?.net_rs)}`}>{today ? rs(today.net_rs) : "-"}</p>
          <p className="text-xs text-muted-foreground">{today ? `${today.closed_count} closed, ${today.open_count} open` : ""}</p></div>
        <div className={card}><p className="text-xs text-muted-foreground">Total ({traded.length} trading days)</p>
          <p className={`text-lg font-bold ${tone(total)}`}>{days ? rs(total) : "-"}</p>
          <p className="text-xs text-muted-foreground">{days ? `${streakNoLoss(days)} days in a row without a loss · ${losing} losing days` : ""}</p></div>
      </div>
      {!days && !err && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
      <div className={card}>
        <div className="flex items-center justify-between mb-2"><h2 className="font-semibold text-foreground">Open trades</h2><Link to="/today" className="text-xs text-primary">All trades →</Link></div>
        {stale && <p role="alert" className="mb-2 text-xs text-bearish">{stale}</p>}
        {open.length === 0 ? <p className="text-sm text-muted-foreground">No open trade.</p> : open.map((t) => (
          <div key={t.id} className="flex justify-between text-sm py-1 border-b border-border last:border-0">
            <span className="text-foreground">{t.symbol} <span className={t.dir === "BUY" ? "text-bullish" : "text-bearish"}>{t.dir}</span></span>
            <span className="text-muted-foreground">in {t.entry ?? "-"} · {stale ? "last seen" : "now"} {t.last_price ?? "-"}</span>
          </div>))}
      </div>
      {/* phones have no sidebar: the way to the other screens */}
      <div className="mt-3 grid grid-cols-3 gap-2 md:hidden">
        {[["/performance", "Performance"], ["/manual-trades", "Manual Trades"], ["/watchlist", "Watchlist"]].map(([to, name]) => (
          <Link key={to} to={to} className="glass-card rounded-lg px-2 py-3 text-center text-xs text-primary">{name}</Link>))}
      </div>
      <p className="text-xs text-muted-foreground mt-4">Paper trades only - no real orders. Sent by the laptop every minute while the market is open.</p>
    </MainLayout>
  );
}
