import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthGuard } from "@/components/AuthGuard";
import Dashboard from "./pages/Dashboard";
import Signals from "./pages/Signals";
import AutoTrading from "./pages/AutoTrading";
import PaperTrades from "./pages/PaperTrades";
import ManualTrades from "./pages/ManualTrades";
import Watchlist from "./pages/Watchlist";
import Performance from "./pages/Performance";
import Settings from "./pages/Settings";
import TodayTrades from "./pages/TodayTrades";
import V0Dashboard from "./pages/V0Dashboard";
import V0Performance from "./pages/V0Performance";
import SharekhanCallback from "./pages/SharekhanCallback";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<AuthGuard><V0Dashboard /></AuthGuard>} />
      <Route path="/old-dashboard" element={<AuthGuard><Dashboard /></AuthGuard>} />
      <Route path="/signals" element={<AuthGuard><Signals /></AuthGuard>} />
      <Route path="/paper-trades" element={<AuthGuard><PaperTrades /></AuthGuard>} />
      <Route path="/auto-trading"element={<AuthGuard><AutoTrading /></AuthGuard>} />
      <Route path="/manual-trades" element={<AuthGuard><ManualTrades /></AuthGuard>} />
      <Route path="/watchlist" element={<AuthGuard><Watchlist /></AuthGuard>} />
      <Route path="/performance" element={<AuthGuard><V0Performance /></AuthGuard>} />
      <Route path="/old-performance" element={<AuthGuard><Performance /></AuthGuard>} />
      <Route path="/today" element={<AuthGuard><TodayTrades /></AuthGuard>} />
      <Route path="/settings" element={<AuthGuard><Settings /></AuthGuard>} />
      <Route path="/sharekhan-callback" element={<AuthGuard><SharekhanCallback /></AuthGuard>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
