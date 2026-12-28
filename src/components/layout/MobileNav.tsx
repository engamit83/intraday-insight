import { NavLink } from "@/components/NavLink";
import { ListChecks, Settings, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

// Phone bottom bar (owner 28 Dec 18:14): the two things used on the phone - today's trades and broker logins (Settings).
export function MobileNav() {
  const { signOut } = useAuth();
  const item = "flex flex-1 flex-col items-center gap-1 py-2 text-xs text-muted-foreground";
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex border-t border-border bg-background/95 backdrop-blur">
      <NavLink to="/today" className={item} activeClassName="text-primary"><ListChecks className="h-5 w-5" />Trades</NavLink>
      <NavLink to="/settings" className={item} activeClassName="text-primary"><Settings className="h-5 w-5" />Logins</NavLink>
      <NavLink to="/" className={item} activeClassName="text-primary"><LayoutDashboard className="h-5 w-5" />Dashboard</NavLink>
      <button type="button" onClick={() => signOut()} className={item}><LogOut className="h-5 w-5" />Logout</button>
    </nav>
  );
}
