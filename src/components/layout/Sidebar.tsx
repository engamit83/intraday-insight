import { NavLink } from "@/components/NavLink";
import { 
  LayoutDashboard, 
  TrendingUp, 
  Activity, 
  BookOpen, 
  Settings, 
  Zap,
  BarChart3,
  FlaskConical,
  LogOut,
  ListChecks
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMarketStatus } from "@/hooks/useMarketStatus";
import { useAuth } from "@/hooks/useAuth";

// 28 Dec (owner 18:41 "keep what is useful for V0 paper trade"): menu = V0 screens only. Hidden (pages kept, URL still works):
// /signals, /paper-trades, /auto-trading (rebuild at step 7), /old-dashboard, /old-performance.
const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: ListChecks, label: "Live Trades (V0)", path: "/today" },
  { icon: Activity, label: "Performance (V0)", path: "/performance" },
  { icon: BookOpen, label: "Manual Trades", path: "/manual-trades" },
  { icon: BarChart3, label: "Watchlist", path: "/watchlist" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar() {
  const { marketOpen } = useMarketStatus();
  const { signOut } = useAuth();
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 glow-effect">
            <Activity className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">TRD App</h1>
            <p className="text-xs text-muted-foreground">Intraday Trading</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              activeClassName="bg-primary/10 text-primary glow-effect"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => signOut()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </nav>

        {/* Market Status */}
        <div className="border-t border-sidebar-border p-4">
          <div className="rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", marketOpen ? "bg-bullish animate-pulse" : "bg-muted-foreground")} />
              <span className="text-xs font-medium text-foreground">{marketOpen ? "Market open" : "Market closed"}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Mon-Fri 09:15 AM - 03:30 PM IST (holidays not shown)</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
