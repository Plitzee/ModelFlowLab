import { useState } from "react";
import { Plus, Database } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";

const DATASETS = [
  { name: "AAPL Daily 5Y", ticker: "AAPL", interval: "1d", range: "2021-01-01 → 2026-05-09", target: "close", features: "open, high, low, volume, MA7, RSI", by: "Jane A.", at: "2026-05-08" },
  { name: "MSFT Hourly Q1", ticker: "MSFT", interval: "1h", range: "2026-01-01 → 2026-03-31", target: "close", features: "volume, MA30, MACD", by: "Tom L.", at: "2026-04-12" },
  { name: "BTC-USD Daily", ticker: "BTC-USD", interval: "1d", range: "2024-01-01 → 2026-05-09", target: "close", features: "volume, MA7, RSI", by: "Jane A.", at: "2026-05-01" },
];

export function DatasetsPage() {
  const [open, setOpen] = useState(false);
  const empty = false;
  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)} className="bg-slate-900 hover:bg-slate-800"><Plus className="size-4 mr-1" />Create Dataset</Button>
      </div>

      {empty ? (
        <Card>
          <CardContent className="py-16 flex flex-col items-center text-center">
            <Database className="size-10 text-slate-300 mb-3" />
            <div>No datasets yet</div>
            <p className="text-sm text-slate-500 mt-1 max-w-sm">Create your first dataset from crawled market data to start training forecasting models.</p>
            <Button className="mt-4 bg-slate-900 hover:bg-slate-800" onClick={() => setOpen(true)}><Plus className="size-4 mr-1" />Create Dataset</Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-slate-500 bg-slate-50">
                <tr>
                  <th className="px-4 py-3">Dataset Name</th>
                  <th className="px-4 py-3">Ticker</th>
                  <th className="px-4 py-3">Interval</th>
                  <th className="px-4 py-3">Date Range</th>
                  <th className="px-4 py-3">Target</th>
                  <th className="px-4 py-3">Features</th>
                  <th className="px-4 py-3">Created By</th>
                  <th className="px-4 py-3">Created At</th>
                </tr>
              </thead>
              <tbody>
                {DATASETS.map((d) => (
                  <tr key={d.name} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3">{d.name}</td>
                    <td className="px-4 py-3">{d.ticker}</td>
                    <td className="px-4 py-3">{d.interval}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{d.range}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-slate-100 text-xs">{d.target}</span></td>
                    <td className="px-4 py-3 text-slate-600 text-xs">{d.features}</td>
                    <td className="px-4 py-3 text-slate-600">{d.by}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{d.at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader><DialogTitle>Create Dataset</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5"><Label>Dataset name</Label><Input placeholder="AAPL Daily 5Y" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Ticker</Label>
                <Select defaultValue="AAPL"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{["AAPL","MSFT","GOOGL","TSLA","BTC-USD"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Interval</Label>
                <Select defaultValue="1d"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="1d">1d</SelectItem><SelectItem value="1h">1h</SelectItem><SelectItem value="15m">15m</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Start date</Label><Input type="date" defaultValue="2021-01-01" /></div>
              <div className="space-y-1.5"><Label>End date</Label><Input type="date" defaultValue="2026-05-09" /></div>
            </div>
            <div className="space-y-1.5"><Label>Target column</Label>
              <Select defaultValue="close"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["close","open","high","low","volume"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Feature columns</Label>
              <div className="grid grid-cols-3 gap-2 text-sm">
                {["open","high","low","volume","MA7","MA30","RSI","MACD"].map(f => (
                  <div key={f} className="flex items-center gap-2"><Checkbox id={`f-${f}`} defaultChecked={["open","high","low","volume"].includes(f)} /><Label htmlFor={`f-${f}`} className="cursor-pointer">{f}</Label></div>
                ))}
              </div>
            </div>
            <div className="rounded-md border border-slate-200 p-3 space-y-2 bg-slate-50/50">
              <div className="text-xs text-slate-600">Preprocessing</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5"><Label className="text-xs">Fill missing</Label>
                  <Select defaultValue="ffill"><SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="ffill">Forward fill</SelectItem><SelectItem value="mean">Mean</SelectItem><SelectItem value="drop">Drop</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5"><Label className="text-xs">Scaling</Label>
                  <Select defaultValue="minmax"><SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="minmax">MinMax</SelectItem><SelectItem value="zscore">Z-Score</SelectItem><SelectItem value="none">None</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)} className="bg-slate-900 hover:bg-slate-800">Create Dataset</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
