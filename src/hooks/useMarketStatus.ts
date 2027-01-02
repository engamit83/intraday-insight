import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { feedState, isMarketOpenNow } from "@/lib/market";

// Real status for the header/sidebar/dashboard. Rules and NSE holidays: lib/market.ts.
//  - feed: the laptop's V0 uploader posts only while the live ticks file is growing (28 Dec); null = not known yet
export { isMarketOpenNow };

export function useMarketStatus() {
  const [marketOpen, setMarketOpen] = useState(isMarketOpenNow());
  const [feed, setFeed] = useState<ReturnType<typeof feedState> | null>(null);
  const [lastPriceAt, setLastPriceAt] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const check = async () => {
      setMarketOpen(isMarketOpenNow());
      const { data } = await supabase
        .from("v0_days" as never)
        .select("updated_at")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (!alive) return;
      const at = (data as { updated_at?: string } | null)?.updated_at ?? null;
      setLastPriceAt(at);
      setFeed(feedState(Date.now(), at));
    };
    check();
    const t = setInterval(check, 60_000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  return { marketOpen, feed, lastPriceAt };
}
