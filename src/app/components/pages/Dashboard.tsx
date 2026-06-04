import { TrendingUp, TrendingDown, Activity, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { StatusBadge } from "../shell";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
  ComposedChart,
} from "recharts";

const aaplData = Array.from({ length: 60 }, (_, i) => {
  const base = 170 + Math.sin(i / 6) * 8 + i * 0.25;
  const actual = i < 45 ? base + (Math.random() - 0.5) * 3 : null;
  const forecast = i >= 40 ? base + Math.sin(i / 4) * 2 + 1 : null;
  const upper = forecast !== null ? forecast + 4 : null;
  const lower = forecast !== null ? forecast - 4 : null;
  return {
    date: `D${i + 1}`,
    actual,
    forecast,
    upper,
    lower,
    band: upper !== null && lower !== null ? upper - lower : null,
  };
});

const KPIS = [
  { label: "Total Symbols", value: "1,284", change: "+24", up: true, icon: Activity },
  { label: "Active Datasets", value: "47", change: "+3", up: true, icon: CheckCircle2 },
  { label: "Forecast Jobs", value: "312", change: "+18", up: true, icon: TrendingUp },
  { label: "Successful Crawls Today", value: "98", change: "-2", up: false, icon: AlertCircle },
];

const latest = [
  { ticker: "AAPL", model: "LSTM", mape: "1.82%", status: "success" as const },
  { ticker: "MSFT", model: "Prophet", mape: "2.41%", status: "success" as const },
  { ticker: "TSLA", model: "Transformer", mape: "—", status: "running" as const },
  { ticker: "BTC-USD", model: "ARIMA", mape: "5.92%", status: "failed" as const },
  { ticker: "GOOGL", model: "LSTM", mape: "—", status: "pending" as const },
];

const crawls = [
  { ticker: "AAPL", time: "07:00", status: "success" as const, rows: 1 },
  { ticker: "MSFT", time: "07:00", status: "success" as const, rows: 1 },
  { ticker: "GOOGL", time: "07:00", status: "success" as const, rows: 1 },
  { ticker: "TSLA", time: "07:00", status: "failed" as const, rows: 0 },
  { ticker: "BTC-USD", time: "07:00", status: "success" as const, rows: 1 },
];

const health = [
  { label: "API Service", status: "active" as const, value: "120ms" },
  { label: "MongoDB", status: "active" as const, value: "OK" },
  { label: "Redis Queue", status: "active" as const, value: "12 jobs" },
  { label: "Worker Pool", status: "running" as const, value: "4/8 busy" },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIS.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-slate-500">{k.label}</div>
                  <div className="size-8 rounded-md bg-slate-100 flex items-center justify-center">
                    <Icon className="size-4 text-slate-700" />
                  </div>
                </div>
                <div className="mt-3 tracking-tight" style={{ fontSize: 28 }}>{k.value}</div>
                <div className={`mt-1 flex items-center gap-1 text-xs ${k.up ? "text-emerald-600" : "text-rose-600"}`}>
                  {k.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  {k.change} vs yesterday
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>AAPL — Actual vs Forecast</CardTitle>
              <p className="text-xs text-slate-500 mt-1">LSTM model · 30-day horizon · 95% CI</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-slate-900" /> Actual</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-500" /> Forecast</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded bg-emerald-200" /> CI</span>
            </div>
          </CardHeader>
          <CardContent>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <ComposedChart data={aaplData}>
                  <defs>
                    <linearGradient id="ci" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={["dataMin - 5", "dataMax + 5"]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="upper" stroke="none" fill="url(#ci)" />
                  <Area type="monotone" dataKey="lower" stroke="none" fill="#fff" />
                  <Line type="monotone" dataKey="actual" stroke="#0f172a" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="forecast" stroke="#10b981" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {health.map((h) => (
              <div key={h.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div>
                  <div className="text-sm">{h.label}</div>
                  <div className="text-xs text-slate-500">{h.value}</div>
                </div>
                <StatusBadge status={h.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Latest Forecast Results</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-slate-500">
                <tr>
                  <th className="pb-2">Ticker</th>
                  <th className="pb-2">Model</th>
                  <th className="pb-2">MAPE</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {latest.map((r) => (
                  <tr key={r.ticker} className="border-t border-slate-100">
                    <td className="py-3">{r.ticker}</td>
                    <td>{r.model}</td>
                    <td className="tabular-nums">{r.mape}</td>
                    <td><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Crawl Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-slate-500">
                <tr>
                  <th className="pb-2">Ticker</th>
                  <th className="pb-2">Time</th>
                  <th className="pb-2">Rows</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {crawls.map((c, i) => (
                  <tr key={i} className="border-t border-slate-100">
                    <td className="py-3">{c.ticker}</td>
                    <td>{c.time}</td>
                    <td className="tabular-nums">{c.rows}</td>
                    <td><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
