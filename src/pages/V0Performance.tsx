import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Loader2 } from "lucide-react";
import { loadDays, loadTrades, rs, tone, dayLabel, streakNoLoss, type V0Day, type V0Trade } from "@/lib/v0";

// Performance = V0 live paper results (owner 28 Dec 18:41). Real data only: the days and trades the laptop sent.
export default function V0Performance() {
  const [days, setDays] = useState<V0Day[] | null>(null);
  const [trades, setTrades] = useState<V0Trade[]>([]);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => { (async () => { try { setDays(await loadDays()); setTrades((await loadTrades()).filter((t) => !t.is_open)); } catch (e) { setErr(String((e as Error).message)); } })(); }, []);

  const traded = (days ?? []).filter((d) => d.closed_count + d.open_count > 0);
  const total = traded.reduce((s, d) => s + d.net_rs, 0);
  const losing = traded.filter((d) => d.net_rs < 0);
  const worst = traded.reduce<V0Day | null>((w, d) => (!w || d.net_rs < w.net_rs ? d : w), null);
  const wins = trades.filter((t) => (t.net_rs ?? 0) > 0).length;
  const months = new Map<string, number>();
  for (const d of traded) months.set(d.day.slice(0, 7), (months.get(d.day.slice(0, 7)) ?? 0) + d.net_rs);
  const card = "glass-card rounded-xl p-4";
  const stat = (label: string, value: string, cls = "text-foreground") => (<div className={card}><p className="text-xs text-muted-foreground">{label}</p><p className={`text-lg font-bold ${cls}`}>{value}</p></div>);

  return (
    <MainLayout>
      <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4">V0 performance</h1>
      {err && <p className="text-bearish text-sm">Could not load: {err}</p>}
      {!days && !err && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
      {days && (<>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {stat("Total result", rs(total), tone(total))}
          {stat("Trading days / losing", `${traded.length} / ${losing.length}`)}
          {stat("Days in a row without a loss", String(streakNoLoss(days)))}
          {stat("Worst day", worst ? `${rs(worst.net_rs)} (${dayLabel(worst.day)})` : "-", tone(worst?.net_rs))}
          {stat("Trades / winners", `${trades.length} / ${wins}`)}
          {stat("Winning trades", trades.length ? `${Math.round((wins / trades.length) * 100)}%` : "-")}
        </div>
        <div className={`${card} mb-4`}><h2 className="font-semibold text-foreground mb-2">By month</h2>
          {[...months.entries()].map(([m, v]) => (<div key={m} className="flex justify-between text-sm py-1"><span className="text-muted-foreground">{m}</span><span className={tone(v)}>{rs(v)}</span></div>))}
          {months.size === 0 && <p className="text-sm text-muted-foreground">No trading days yet.</p>}</div>
        <div className={card}><h2 className="font-semibold text-foreground mb-2">By day</h2>
          {days.map((d) => (<div key={d.day} className="flex justify-between text-sm py-1 border-b border-border last:border-0"><span className="text-muted-foreground">{dayLabel(d.day)}</span>
            <span className="text-muted-foreground">{d.closed_count} trades</span><span className={tone(d.net_rs)}>{rs(d.net_rs)}</span></div>))}</div>
        <p className="text-xs text-muted-foreground mt-4">From 21 Dec (first day sent to the app). Paper trades only.</p>
      </>)}
    </MainLayout>
  );
}
