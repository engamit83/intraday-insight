import { useEffect, useState } from "react";
import { Bot, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Paper/real mode (APP-BUILD step 7a, Amit 28 Dec 18:48). Paper is the only mode that exists; the database refuses anything else for now.
// The limits are saved per user and will apply to real-money mode only - the card says so, nothing here pretends to act on paper trades.
const FIELDS = [
  { key: "max_loss_rs", label: "Stop for the day after a loss of (₹)", min: 100, max: 10000000 },
  { key: "max_trades", label: "Most trades in a day", min: 1, max: 100 },
  { key: "max_capital_rs", label: "Most money in use at once (₹)", min: 1000, max: 1000000000 },
] as const;
type Key = (typeof FIELDS)[number]["key"];
type Values = Record<Key, string>;
const EMPTY: Values = { max_loss_rs: "", max_trades: "", max_capital_rs: "" };

export function TradingModeCard() {
  const { user } = useAuth();
  const [v, setV] = useState<Values>(EMPTY);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("v0_trading_prefs" as never).select("max_loss_rs, max_trades, max_capital_rs").eq("user_id", user.id).maybeSingle().then(({ data, error }) => {
      if (error) return setState("error");
      const d = (data ?? {}) as Partial<Record<Key, number | null>>;
      setV({ max_loss_rs: d.max_loss_rs?.toString() ?? "", max_trades: d.max_trades?.toString() ?? "", max_capital_rs: d.max_capital_rs?.toString() ?? "" });
      setState("ready");
    });
  }, [user]);

  const save = async () => {
    if (!user) return;
    const row: Record<string, number | string | null> = { user_id: user.id, updated_at: new Date().toISOString() };
    for (const f of FIELDS) {
      const t = v[f.key].trim();
      const n = Number(t);
      if (t !== "" && (!Number.isInteger(n) || n < f.min || n > f.max)) {
        toast.error(`${f.label}: enter a whole number from ${f.min.toLocaleString("en-IN")} to ${f.max.toLocaleString("en-IN")}`);
        return;
      }
      row[f.key] = t === "" ? null : n;
    }
    setSaving(true);
    const { error } = await supabase.from("v0_trading_prefs" as never).upsert(row as never, { onConflict: "user_id" });
    setSaving(false);
    if (error) toast.error("Limits were not saved. Please try again.");
    else toast.success("Limits saved");
  };

  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-primary" />
          <h4 className="font-medium text-foreground">Trading mode</h4>
        </div>
        <span className="rounded-full bg-bullish/15 px-3 py-1 text-sm font-medium text-bullish">Paper</span>
      </div>
      <p className="text-xs text-muted-foreground">
        All trades are paper trades. Real-money trading is not built yet, so it cannot be turned on.
      </p>
      <div className="space-y-3">
        <p className="text-sm text-foreground">Daily limits for real-money trading later. They do not change paper trades.</p>
        {state === "loading" && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
        {state === "error" && <p className="text-sm text-bearish">Could not load your limits. Reload the page to try again.</p>}
        {state === "ready" && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              {FIELDS.map((f) => (
                <div key={f.key} className="flex flex-col justify-end gap-1">
                  <Label htmlFor={f.key} className="text-xs text-muted-foreground">{f.label}</Label>
                  <Input id={f.key} inputMode="numeric" placeholder="Not set" value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
                </div>
              ))}
            </div>
            <Button onClick={save} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save limits
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
