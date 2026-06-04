import { useState } from "react";
import { Play, Save, Download, GitCompare, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Progress } from "../ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { StatusBadge } from "../shell";
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";

const data = Array.from({ length: 80 }, (_, i) => {
  const base = 175 + Math.sin(i / 7) * 10 + i * 0.3;
  const actual = i < 60 ? base + (Math.random() - 0.5) * 3 : null;
  const f = i >= 55 ? base + Math.sin(i / 5) * 2 + 0.8 : null;
  return {
    d: `D${i + 1}`,
    actual,
    forecast: f,
    upper: f !== null ? f + 5 : null,
    lower: f !== null ? f - 5 : null,
  };
});

const tableRows = data
  .filter((r) => r.forecast !== null)
  .slice(0, 8)
  .map((r, i) => ({
    date: `2026-05-${String(10 + i).padStart(2, "0")}`,
    yhat: r.forecast!.toFixed(2),
    lower: r.lower!.toFixed(2),
    upper: r.upper!.toFixed(2),
  }));

export function ForecastPage() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(100);
  const [status, setStatus] = useState<"success" | "running" | "pending">("success");

  const run = () => {
    setRunning(true);
    setStatus("running");
    setProgress(0);
    let p = 0;
    const id = setInterval(() => {
      p += 8;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(id);
        setRunning(false);
        setStatus("success");
      }
    }, 200);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <Card className="xl:col-span-1 h-fit">
        <CardHeader><CardTitle>Forecast Configuration</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5"><Label>Dataset</Label>
            <Select defaultValue="aapl-5y"><SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="aapl-5y">AAPL Daily 5Y</SelectItem>
                <SelectItem value="msft-q1">MSFT Hourly Q1</SelectItem>
                <SelectItem value="btc">BTC-USD Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5"><Label>Model</Label>
            <Select defaultValue="lstm"><SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {["ARIMA","Prophet","LSTM","GRU","Transformer","N-BEATS","TFT"].map(m => <SelectItem key={m} value={m.toLowerCase()}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5"><Label>Trained artifact</Label>
            <Select defaultValue="v3"><SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="v3">lstm_aapl_v3 (best · MAPE 1.8%)</SelectItem>
                <SelectItem value="v2">lstm_aapl_v2</SelectItem>
                <SelectItem value="new">Train a new artifact</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Horizon</Label><Input defaultValue="30" /></div>
            <div className="space-y-1.5"><Label>Confidence</Label><Input defaultValue="0.95" /></div>
            <div className="space-y-1.5"><Label>Window size</Label><Input defaultValue="60" /></div>
            <div className="space-y-1.5"><Label>Epochs</Label><Input defaultValue="50" /></div>
            <div className="space-y-1.5"><Label>Batch size</Label><Input defaultValue="32" /></div>
            <div className="space-y-1.5"><Label>Learning rate</Label><Input defaultValue="0.001" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Date from</Label><Input type="date" defaultValue="2026-04-01" /></div>
            <div className="space-y-1.5"><Label>Date to</Label><Input type="date" defaultValue="2026-05-09" /></div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button onClick={run} disabled={running} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
              {running ? <><Loader2 className="size-4 mr-1 animate-spin" />Running...</> : <><Play className="size-4 mr-1" />Run Forecast</>}
            </Button>
            <Button variant="outline"><Save className="size-4" /></Button>
          </div>
        </CardContent>
      </Card>

      <div className="xl:col-span-2 space-y-6">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <StatusBadge status={status} />
                <div>
                  <div className="text-sm">Forecast Job · LSTM × AAPL Daily 5Y</div>
                  <div className="text-xs text-slate-500 tabular-nums">Started 14:02:11 · Finished 14:02:48 · Runtime 37s</div>
                </div>
              </div>
            </div>
            {running && <Progress value={progress} className="mt-4" />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Actual vs Forecast — AAPL</CardTitle>
              <p className="text-xs text-slate-500 mt-1">Confidence interval (95%) · 30-day horizon</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download className="size-4 mr-1" />Export CSV</Button>
              <Button variant="outline" size="sm"><GitCompare className="size-4 mr-1" />Compare</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <ComposedChart data={data}>
                  <defs>
                    <linearGradient id="ci2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="d" tick={{ fontSize: 10, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={["dataMin - 5", "dataMax + 5"]} />
                  <Tooltip />
                  <ReferenceLine x="D55" stroke="#94a3b8" strokeDasharray="3 3" label={{ value: "Forecast start", fontSize: 10, fill: "#64748b" }} />
                  <Area type="monotone" dataKey="upper" stroke="none" fill="url(#ci2)" />
                  <Area type="monotone" dataKey="lower" stroke="none" fill="#fff" />
                  <Line type="monotone" dataKey="actual" stroke="#0f172a" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="forecast" stroke="#10b981" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "MAE", value: "1.24" },
            { label: "RMSE", value: "1.87" },
            { label: "MAPE", value: "1.82%" },
            { label: "Direction Acc.", value: "67.4%" },
          ].map((m) => (
            <Card key={m.label}>
              <CardContent className="p-5">
                <div className="text-xs text-slate-500">{m.label}</div>
                <div className="tracking-tight mt-1" style={{ fontSize: 24 }}>{m.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle>Forecast Values</CardTitle></CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-slate-500 bg-slate-50">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">yhat</th>
                  <th className="px-4 py-3">yhat_lower</th>
                  <th className="px-4 py-3">yhat_upper</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((r) => (
                  <tr key={r.date} className="border-t border-slate-100">
                    <td className="px-4 py-3 tabular-nums">{r.date}</td>
                    <td className="px-4 py-3 tabular-nums">{r.yhat}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-600">{r.lower}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-600">{r.upper}</td>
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
