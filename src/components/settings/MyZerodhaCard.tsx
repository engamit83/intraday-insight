import { useCallback, useEffect, useState } from "react";
import { CheckCircle, Copy, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// A member's own Zerodha account (APP-BUILD step 5). Zerodha allows one client ID per Kite app, so each member enters the keys of his own app.
// Amit does not see this card: his Zerodha login is the price feed (kite-auth). Server side: functions/broker-connect.
type Status = { connected: false } | { connected: true; client_id: string; key_end: string; logged_in_today: boolean; saved_at: string | null };
const REDIRECT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/broker-connect`;
const FIELDS = [
  { key: "client_id", label: "Zerodha client ID", type: "text" },
  { key: "api_key", label: "API key", type: "text" },
  { key: "api_secret", label: "API secret", type: "password" },
] as const;
const EMPTY = { client_id: "", api_key: "", api_secret: "" };

async function call<T>(body: Record<string, string>): Promise<{ data?: T; error?: string }> {
  const { data, error } = await supabase.functions.invoke("broker-connect", { body });
  if (!error) return { data: data as T };
  const said = await (error as { context?: Response }).context?.json?.().catch(() => null);
  return { error: said?.error ?? "No answer from the server. Please try again." };
}

export function MyZerodhaCard() {
  const [s, setS] = useState<Status | "loading" | "error">("loading");
  const [v, setV] = useState(EMPTY);
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await call<Status>({ action: "status" });
    setS(r.data ?? "error");
  }, []);
  useEffect(() => {
    load();
    // the Zerodha page sends the user back here by hand: look again when the app is in front
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, [load]);

  const save = async () => {
    setBusy(true);
    const r = await call({ action: "save", ...v });
    setBusy(false);
    if (r.error) return void toast.error(r.error);
    setV(EMPTY); setEdit(false);
    toast.success("Keys saved. Now log in to Zerodha.");
    load();
  };
  const login = async () => {
    setBusy(true);
    const r = await call<{ url: string }>({ action: "start" });
    if (r.data?.url) { window.location.href = r.data.url; return; }
    setBusy(false);
    toast.error(r.error ?? "Could not start the login.");
  };
  const copy = () => navigator.clipboard.writeText(REDIRECT).then(() => toast.success("Copied"), () => toast.error("Could not copy"));

  const form = s !== "loading" && s !== "error" && (!s.connected || edit);
  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border space-y-4">
      {s === "loading" && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
      {s === "error" && <p className="text-sm text-bearish">Could not check your Zerodha account. Reload the page to try again.</p>}
      {typeof s === "object" && s.connected && !edit && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 font-medium">
              {s.logged_in_today ? <><CheckCircle className="h-5 w-5 text-bullish" /><span className="text-bullish">Logged in today</span></> : <span className="text-foreground">Not logged in today</span>}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Client {s.client_id}, key ending {s.key_end}</p>
          </div>
          <div className="flex gap-2">
            {!s.logged_in_today && <Button onClick={login} disabled={busy}><ExternalLink className="h-4 w-4 mr-2" />Log in</Button>}
            <Button variant="outline" onClick={() => setEdit(true)} disabled={busy}>Change keys</Button>
          </div>
        </div>
      )}
      {form && (
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); save(); }}>
          <p className="text-sm text-foreground">Make your own app at developers.kite.trade (type: Personal), with this redirect URL:</p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 break-all rounded bg-secondary px-2 py-1 text-xs text-foreground">{REDIRECT}</code>
            <Button type="button" variant="outline" size="icon" className="shrink-0" aria-label="Copy the redirect URL" onClick={copy}><Copy className="h-4 w-4" /></Button>
          </div>
          {FIELDS.map((f) => (
            <div key={f.key} className="space-y-1">
              <Label htmlFor={f.key} className="text-xs text-muted-foreground">{f.label}</Label>
              <Input id={f.key} type={f.type} autoComplete="off" value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            </div>
          ))}
          <div className="flex gap-2">
            <Button type="submit" disabled={busy || Object.values(v).some((x) => !x.trim())}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save keys</Button>
            {edit && <Button type="button" variant="outline" onClick={() => { setEdit(false); setV(EMPTY); }}>Cancel</Button>}
          </div>
        </form>
      )}
      <p className="text-xs text-muted-foreground">Trades are paper trades. The app cannot place orders in your account.</p>
    </div>
  );
}
