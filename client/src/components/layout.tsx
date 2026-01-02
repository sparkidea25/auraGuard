import { Link, useLocation } from "wouter";
import { LayoutDashboard, Wallet, Vote, Settings, ShieldCheck, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";
import ConnectWallet from "./connect-wallet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Wallet, label: "Deposit & Stake", href: "/deposit" },
    { icon: Vote, label: "Governance", href: "/governance" },
    { icon: PieChart, label: "Performance", href: "/performance" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar/50 backdrop-blur-xl">
        <div className="flex h-16 items-center px-6 border-b border-sidebar-border/50">
          <ShieldCheck className="h-8 w-8 text-primary mr-3" />
          <span className="text-xl font-bold font-display tracking-tight text-white">Aura<span className="text-primary">.fi</span></span>
        </div>

        <nav className="space-y-1 p-4 mt-4">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer group",
                    isActive
                      ? "bg-sidebar-primary/10 text-primary shadow-[0_0_20px_-12px_rgba(16,185,129,0.5)] border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-colors",
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    )}
                  />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-6">
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
            <h4 className="text-sm font-semibold text-primary mb-1">APY Update</h4>
            <p className="text-xs text-muted-foreground">Current pension yield is up 2.4% this week.</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64 flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between px-8 bg-background/80 backdrop-blur-md border-b border-white/5">
          <h1 className="text-xl font-medium font-display text-white">
            {navItems.find(i => i.href === location)?.label || "Dashboard"}
          </h1>
          <div className="flex items-center gap-4">
            <ConnectWallet />
          </div>
        </header>
        <div className="p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}