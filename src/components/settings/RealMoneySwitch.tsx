import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Real-money switch + one-tap STOP (APP-BUILD step 7, design decided by Amit 28 Dec 18:48).
// HIDDEN: shown only when REAL_MONEY_BUILT is true. It stays false until a real broker connection (step 8) is built and paper-tested and Amit's
// legal check is done. The database also refuses a real-money date (constraint real_not_built), so nothing here can turn real money on today.
// The switch is a DATE: it counts only on that day, so it is off again every morning. Only the user turns it on.
export const REAL_MONEY_BUILT = false;

type Limits = { max_loss_rs: number | null; max_trades: number | null; max_capital_rs: number | null };
export const istToday = () => new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);

export function RealMoneySwitch({ userId, limits, realOn, stoppedOn, onChange }: {
  userId: string; limits: Limits; realOn: string | null; stoppedOn: string | null; onChange: (x: { real_on_date?: string | null; stopped_on?: string }) => void;
}) {
  const [ask, setAsk] = useState(false);
  const [word, setWord] = useState("");
  const [busy, setBusy] = useState(false);
  const day = istToday();
  const on = realOn === day, stopped = stoppedOn === day;
  const limitsSet = [limits.max_loss_rs, limits.max_trades, limits.max_capital_rs].every((n) => typeof n === "number" && n > 0);

  const write = async (x: { real_on_date?: string | null; stopped_on?: string }, done: string, failed: string) => {
    setBusy(true);
    // .select() returns the saved row: no row back = nothing was saved, and the user is told so
    const { data, error } = await supabase.from("v0_trading_prefs" as never).update({ ...x, updated_at: new Date().toISOString() } as never).eq("user_id", userId).select("user_id");
    setBusy(false);
    if (error || !(data as unknown[] | null)?.length) { toast.error(failed); return; }
    onChange(x);
    toast.success(done);
  };
  const turnOn = async () => {
    setAsk(false); setWord("");
    await write({ real_on_date: istToday() }, "Real money is ON for today", "Real money was NOT turned on.");
  };

  return (
    <div className="space-y-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-medium text-foreground">Real money: <span className={on ? "text-bearish" : "text-bullish"}>{on ? (stopped ? "ON, new trades stopped" : "ON today") : "OFF (paper)"}</span></p>
          <p className="text-xs text-muted-foreground">Turns itself off every morning.</p>
        </div>
        {on
          ? <Button variant="outline" disabled={busy} onClick={() => write({ real_on_date: null }, "Real money is OFF", "Not changed. Real money is still ON. Try again.")}>Turn off</Button>
          : <Button variant="outline" disabled={busy || !limitsSet || stopped} onClick={() => setAsk(true)}>Turn on for today</Button>}
      </div>
      {!on && !limitsSet && <p className="text-xs text-muted-foreground">Save all three limits first.</p>}
      {on && !stopped && (
        <Button variant="destructive" className="h-14 w-full text-lg" disabled={busy}
          onClick={() => write({ stopped_on: istToday() }, "Stopped. No new trades today.", "STOP was NOT saved. Press again.")}>
          {busy && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}STOP
        </Button>
      )}
      {on && <p className="text-xs text-muted-foreground">{stopped ? "No new real trades today. Open trades are still closed by the exit rules." : "STOP blocks new real trades for today. Open trades are still closed by the exit rules."}</p>}

      <AlertDialog open={ask} onOpenChange={(o) => { setAsk(o); setWord(""); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Trade with real money today?</AlertDialogTitle>
            <AlertDialogDescription>
              Orders go to your own broker account and you can lose money. Limits today: loss ₹{limits.max_loss_rs?.toLocaleString("en-IN")}, {limits.max_trades} trades, ₹{limits.max_capital_rs?.toLocaleString("en-IN")} in use. Type REAL to confirm.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input aria-label="Type REAL to confirm" autoComplete="off" value={word} onChange={(e) => setWord(e.target.value)} placeholder="REAL" />
          <AlertDialogFooter>
            <AlertDialogCancel>Stay on paper</AlertDialogCancel>
            <Button variant="destructive" disabled={word !== "REAL"} onClick={turnOn}>Turn on for today</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
