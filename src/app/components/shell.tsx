import { ReactNode } from "react";
import {
  LayoutDashboard,
  CandlestickChart,
  Database,
  LineChart,
  Boxes,
  ListChecks,
  CalendarClock,
  Shield,
  Settings as SettingsIcon,
  Search,
  Bell,
  TrendingUp,
  LogOut,
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { cn } from "./ui/utils";

export type PageKey =
  | "dashboard"
  | "market"
  | "datasets"
  | "forecast"
  | "models"
  | "jobs"
  | "schedules"
  | "admin"
  | "settings";

const NAV: { key: PageKey; label: string; icon: any }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "market", label: "Market Data", icon: CandlestickChart },
  { key: "datasets", label: "Datasets", icon: Database },
  { key: "forecast", label: "Forecast", icon: LineChart },
  { key: "models", label: "Models", icon: Boxes },
  { key: "jobs", label: "Jobs", icon: ListChecks },
  { key: "schedules", label: "Schedules", icon: CalendarClock },
  { key: "admin", label: "Admin", icon: Shield },
  { key: "settings", label: "Settings", icon: SettingsIcon },
];

export function Shell({
  page,
  setPage,
  onLogout,
  children,
}: {
  page: PageKey;
  setPage: (p: PageKey) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  const current = NAV.find((n) => n.key === page);
  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-slate-900 text-slate-200 flex flex-col">
        <div className="px-5 py-5 flex items-center gap-2 border-b border-slate-800">
          <div className="size-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <TrendingUp className="size-5 text-emerald-400" />
          </div>
          <div>
            <div className="tracking-tight text-white">FinTS</div>
            <div className="text-xs text-slate-400">Forecast Platform</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = page === n.key;
            return (
              <button
                key={n.key}
                onClick={() => setPage(n.key)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  active
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent",
                )}
              >
                <Icon className="size-4" />
                {n.label}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="size-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center gap-4">
          <div>
            <div className="text-xs text-slate-500">FinTS Forecast</div>
            <div className="tracking-tight">{current?.label}</div>
          </div>
          <div className="flex-1 max-w-md ml-6 relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9 bg-slate-50 border-slate-200" placeholder="Search tickers, datasets, jobs..." />
          </div>
          <button className="relative size-9 rounded-md hover:bg-slate-100 flex items-center justify-center">
            <Bell className="size-4 text-slate-600" />
            <span className="absolute top-2 right-2 size-2 rounded-full bg-emerald-500" />
          </button>
          <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border border-emerald-200">
            Analyst
          </Badge>
          <Avatar className="size-9">
            <AvatarFallback className="bg-slate-900 text-white text-xs">JA</AvatarFallback>
          </Avatar>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: "success" | "running" | "failed" | "pending" | "cancelled" | "active" }) {
  const map: Record<string, string> = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    running: "bg-sky-50 text-sky-700 border-sky-200",
    failed: "bg-rose-50 text-rose-700 border-rose-200",
    pending: "bg-slate-100 text-slate-600 border-slate-200",
    cancelled: "bg-amber-50 text-amber-700 border-amber-200",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs capitalize", map[status])}>
      {status === "running" && <span className="size-1.5 rounded-full bg-sky-500 animate-pulse" />}
      {status === "success" && <span className="size-1.5 rounded-full bg-emerald-500" />}
      {status === "active" && <span className="size-1.5 rounded-full bg-emerald-500" />}
      {status === "failed" && <span className="size-1.5 rounded-full bg-rose-500" />}
      {status === "pending" && <span className="size-1.5 rounded-full bg-slate-400" />}
      {status === "cancelled" && <span className="size-1.5 rounded-full bg-amber-500" />}
      {status}
    </span>
  );
}
