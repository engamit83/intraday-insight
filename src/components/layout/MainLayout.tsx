import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";

interface MainLayoutProps {
  children: ReactNode;
}

// 28 Dec (owner: use it from the phone): sidebar only on wide screens; on phones a bottom bar instead.
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block"><Sidebar /></div>
      <div className="md:pl-64 pb-20 md:pb-0">
        <Header />
        <main className="p-3 md:p-6">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
