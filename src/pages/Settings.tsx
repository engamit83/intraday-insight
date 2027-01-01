import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Loader2, CheckCircle, Key } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { MyZerodhaCard } from "@/components/settings/MyZerodhaCard";
import { TradingModeCard } from "@/components/settings/TradingModeCard";

type SharekhanStatus = "checking" | "connected" | "disconnected" | "error";
// Zerodha (Kite) login status - owner 28 Dec 17:58. The login itself is the kite-auth function (also used from the phone link).
type KiteStatus = { state: "checking" | "today" | "old" | "error"; savedAt?: string | null };
const KITE_AUTH = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/kite-auth`;

export default function Settings() {
  const { user } = useAuth();
  const [status, setStatus] = useState<SharekhanStatus>("checking");
  const [connecting, setConnecting] = useState(false);
  const [kite, setKite] = useState<KiteStatus>({ state: "checking" });

  // The price-feed logins (Zerodha + Sharekhan below) belong to the owner; a member connects his own account; a new sign-up sees neither.
  const [role, setRole] = useState<"loading" | "owner" | "member" | "none" | "error">("loading");
  useEffect(() => {
    if (!user) return;
    supabase.from("v0_members" as never).select("role").eq("user_id", user.id).maybeSingle().then(({ data, error }) => {
      const found = (data as { role?: "owner" | "member" } | null)?.role;
      setRole(error ? "error" : found ?? "none");
    });
  }, [user]);

  useEffect(() => {
    fetch(`${KITE_AUTH}?status=1`)
      .then((r) => r.json())
      .then((j) => setKite({ state: j.logged_in_today ? "today" : "old", savedAt: j.saved_at }))
      .catch(() => setKite({ state: "error" }));
  }, []);

  const kiteTime = (iso?: string | null) =>
    iso ? new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "never";

  // Backend health check (source of truth)
  useEffect(() => {
    if (!user) return;

    const checkHealth = async () => {
      setStatus("checking");

      const { data, error } = await supabase.functions.invoke(
        "sharekhan-auth",
        { body: { action: "health" } }
      );

      if (error) {
        console.error(error);
        setStatus("error");
        return;
      }

      setStatus(data?.status === "AUTH_OK" ? "connected" : "disconnected");
    };

    checkHealth();
  }, [user]);

  // Start Sharekhan OAuth (hard redirect only)
  const connectSharekhan = async () => {
    if (!user) {
      toast.error("Please sign in first");
      return;
    }

    setConnecting(true);

    const { data, error } = await supabase.functions.invoke(
      "sharekhan-auth",
      { method: "POST" }
    );

    if (error || !data?.fullUrl) {
      console.error(error);
      toast.error("Failed to start Sharekhan login");
      setConnecting(false);
      return;
    }

    window.location.href = data.fullUrl;
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      </div>

      <Tabs defaultValue="api" className="space-y-6">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger
            value="api"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Key className="h-4 w-4 mr-2" />
            API Keys
          </TabsTrigger>
        </TabsList>

        <TabsContent value="api">
          <div className="glass-card rounded-xl p-6 space-y-6">
            {role === "loading" && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
            {role === "none" && <p className="text-sm text-muted-foreground">Broker accounts are not open for your login yet. Ask Amit to add you.</p>}
            {role === "member" && (
              <>
                <h3 className="text-lg font-semibold text-foreground">Your Zerodha account</h3>
                <MyZerodhaCard />
              </>
            )}
            {/* "error" keeps the owner's cards: the morning login must never disappear because one read failed */}
            {(role === "owner" || role === "error") && (<>
            <h3 className="text-lg font-semibold text-foreground">
              Zerodha (Kite) Login
            </h3>

            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {kite.state === "checking" && (
                    <>
                      <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
                      <span className="text-muted-foreground">Checking login…</span>
                    </>
                  )}
                  {kite.state === "today" && (
                    <>
                      <CheckCircle className="h-5 w-5 text-bullish" />
                      <span className="text-bullish font-medium">Logged in today ({kiteTime(kite.savedAt)})</span>
                    </>
                  )}
                  {kite.state === "old" && (
                    <span className="text-muted-foreground">Not logged in today (last: {kiteTime(kite.savedAt)})</span>
                  )}
                  {kite.state === "error" && <span className="text-bearish">Could not check the login</span>}
                </div>
                {kite.state !== "today" && (
                  <Button onClick={() => (window.location.href = `${KITE_AUTH}?start=1`)} className="bg-primary hover:bg-primary/90">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Connect Zerodha
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Log in after 06:00 each market day (Kite cancels every login at 06:00). The laptop feed picks it up within a minute. Prices only - no orders are ever placed.
              </p>
            </div>

            <h3 className="text-lg font-semibold text-foreground">
              Sharekhan Integration
            </h3>

            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {status === "checking" && (
                    <>
                      <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
                      <span className="text-muted-foreground">
                        Checking connection…
                      </span>
                    </>
                  )}

                  {status === "connected" && (
                    <>
                      <CheckCircle className="h-5 w-5 text-bullish" />
                      <span className="text-bullish font-medium">
                        Connected
                      </span>
                    </>
                  )}

                  {status === "disconnected" && (
                    <span className="text-muted-foreground">Not connected</span>
                  )}

                  {status === "error" && (
                    <span className="text-bearish">Connection error</span>
                  )}
                </div>

                {status !== "connected" && (
                  <Button
                    onClick={connectSharekhan}
                    disabled={connecting || status === "checking"}
                    className="bg-primary hover:bg-primary/90"
                  >
                    {connecting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Connecting…
                      </>
                    ) : (
                      <>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Connect Sharekhan
                      </>
                    )}
                  </Button>
                )}
              </div>

              {status === "connected" && (
                <p className="text-xs text-muted-foreground mt-3">
                  Sharekhan account is connected. The live feed uses Zerodha for now.
                </p>
              )}
            </div>

            </>)}

            <TradingModeCard />
          </div>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}
