import { useState } from "react";
import { RefreshCw, X } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { StatusBadge } from "../shell";

type Job = {
  id: string;
  type: "crawl" | "train" | "forecast";
  ref: string;
  model?: string;
  status: "success" | "running" | "failed" | "pending" | "cancelled";
  by: string;
  start: string;
  end: string;
  runtime: string;
  err?: string;
};

const JOBS: Job[] = [
  { id: "j-1042", type: "crawl", ref: "AAPL", status: "success", by: "system", start: "07:00:01", end: "07:00:14", runtime: "13s" },
  { id: "j-1041", type: "crawl", ref: "TSLA", status: "failed", by: "system", start: "07:00:01", end: "07:00:09", runtime: "8s", err: "Yahoo Finance API rate limit exceeded (429)" },
  { id: "j-1040", type: "train", ref: "AAPL Daily 5Y", model: "LSTM", status: "success", by: "Jane A.", start: "13:42:10", end: "13:48:31", runtime: "6m 21s" },
  { id: "j-1039", type: "forecast", ref: "AAPL Daily 5Y", model: "LSTM", status: "running", by: "Jane A.", start: "14:02:11", end: "—", runtime: "—" },
  { id: "j-1038", type: "forecast", ref: "BTC Daily", model: "ARIMA", status: "pending", by: "Tom L.", start: "—", end: "—", runtime: "—" },
  { id: "j-1037", type: "train", ref: "MSFT Hourly Q1", model: "Transformer", status: "cancelled", by: "Tom L.", start: "12:01:00", end: "12:03:42", runtime: "2m 42s" },
];

export function JobsPage() {
  const [tab, setTab] = useState("all");
  const [active, setActive] = useState<Job | null>(null);
  const filtered = JOBS.filter((j) => tab === "all" || j.type === tab);

  return (
    <div className="space-y-4">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="crawl">Crawl Jobs</TabsTrigger>
          <TabsTrigger value="train">Train Jobs</TabsTrigger>
          <TabsTrigger value="forecast">Forecast Jobs</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-slate-500 bg-slate-50">
              <tr>
                <th className="px-4 py-3">Job ID</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Ticker / Dataset</th>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">By</th>
                <th className="px-4 py-3">Started</th>
                <th className="px-4 py-3">Runtime</th>
                <th className="px-4 py-3">Error</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((j) => (
                <tr key={j.id} className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={() => setActive(j)}>
                  <td className="px-4 py-3 font-mono text-xs">{j.id}</td>
                  <td className="px-4 py-3 capitalize">{j.type}</td>
                  <td className="px-4 py-3">{j.ref}</td>
                  <td className="px-4 py-3 text-slate-600">{j.model ?? "—"}</td>
                  <td className="px-4 py-3"><StatusBadge status={j.status} /></td>
                  <td className="px-4 py-3 text-slate-600">{j.by}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-600">{j.start}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-600">{j.runtime}</td>
                  <td className="px-4 py-3 text-rose-600 text-xs truncate max-w-[200px]">{j.err ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Sheet open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <SheetContent className="sm:max-w-lg overflow-y-auto" aria-describedby={undefined}>
          <SheetHeader><SheetTitle>Job Detail · {active?.id}</SheetTitle></SheetHeader>
          {active && (
            <div className="space-y-4 mt-4">
              <div className="flex items-center gap-2"><StatusBadge status={active.status} /><span className="text-sm capitalize">{active.type}</span></div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><div className="text-xs text-slate-500">Ref</div>{active.ref}</div>
                <div><div className="text-xs text-slate-500">Model</div>{active.model ?? "—"}</div>
                <div><div className="text-xs text-slate-500">Started</div><span className="tabular-nums">{active.start}</span></div>
                <div><div className="text-xs text-slate-500">Runtime</div><span className="tabular-nums">{active.runtime}</span></div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Params</div>
                <pre className="text-xs bg-slate-900 text-slate-200 p-3 rounded font-mono overflow-x-auto">{`{
  "interval": "1d",
  "epochs": 50,
  "batch_size": 32,
  "lr": 0.001
}`}</pre>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Logs</div>
                <pre className="text-xs bg-slate-900 text-slate-200 p-3 rounded font-mono overflow-x-auto max-h-48">{`[07:00:01] Starting job...
[07:00:02] Connecting to Yahoo Finance
[07:00:03] Downloading OHLCV
[07:00:14] Inserted 1 row → MongoDB
[07:00:14] Done`}</pre>
              </div>
              {active.err && (
                <div className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{active.err}</div>
              )}
              <div>
                <div className="text-xs text-slate-500 mb-1">Output artifact</div>
                <code className="text-xs bg-slate-100 p-2 rounded block break-all">/artifacts/{active.id}/output.parquet</code>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1"><RefreshCw className="size-4 mr-1" />Retry</Button>
                <Button variant="outline" className="flex-1"><X className="size-4 mr-1" />Cancel</Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
