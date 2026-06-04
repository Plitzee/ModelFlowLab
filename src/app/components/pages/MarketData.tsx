import { useState } from "react";
import { Plus, Download, MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { StatusBadge } from "../shell";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const SYMBOLS = [
  { ticker: "AAPL", name: "Apple Inc.", market: "NASDAQ", type: "Stock", interval: "1d", last: "2026-05-10 07:00", status: "success" as const },
  { ticker: "MSFT", name: "Microsoft Corp.", market: "NASDAQ", type: "Stock", interval: "1d", last: "2026-05-10 07:00", status: "success" as const },
  { ticker: "GOOGL", name: "Alphabet Inc.", market: "NASDAQ", type: "Stock", interval: "1d", last: "2026-05-10 07:00", status: "success" as const },
  { ticker: "TSLA", name: "Tesla Inc.", market: "NASDAQ", type: "Stock", interval: "1d", last: "2026-05-10 07:00", status: "failed" as const },
  { ticker: "BTC-USD", name: "Bitcoin USD", market: "Crypto", type: "Crypto", interval: "1d", last: "2026-05-10 07:00", status: "success" as const },
];

const priceData = Array.from({ length: 40 }, (_, i) => ({
  d: `D${i + 1}`,
  close: 175 + Math.sin(i / 4) * 6 + i * 0.3 + Math.random() * 2,
}));

export function MarketDataPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("AAPL");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          <Select defaultValue="all">
            <SelectTrigger className="w-40 bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Markets</SelectItem>
              <SelectItem value="nasdaq">NASDAQ</SelectItem>
              <SelectItem value="nyse">NYSE</SelectItem>
              <SelectItem value="crypto">Crypto</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-36 bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="stock">Stock</SelectItem>
              <SelectItem value="crypto">Crypto</SelectItem>
              <SelectItem value="forex">Forex</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="1d">
            <SelectTrigger className="w-28 bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">1d</SelectItem>
              <SelectItem value="1h">1h</SelectItem>
              <SelectItem value="15m">15m</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white"><Download className="size-4 mr-1" />Crawl Now</Button>
          <Button onClick={() => setOpen(true)} className="bg-slate-900 hover:bg-slate-800"><Plus className="size-4 mr-1" />Add Symbol</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-slate-500 bg-slate-50">
              <tr>
                <th className="px-4 py-3">Ticker</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Market</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Interval</th>
                <th className="px-4 py-3">Last Crawled</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {SYMBOLS.map((s) => (
                <tr
                  key={s.ticker}
                  className={`border-t border-slate-100 hover:bg-slate-50 cursor-pointer ${selected === s.ticker ? "bg-emerald-50/40" : ""}`}
                  onClick={() => setSelected(s.ticker)}
                >
                  <td className="px-4 py-3">{s.ticker}</td>
                  <td className="px-4 py-3 text-slate-600">{s.name}</td>
                  <td className="px-4 py-3">{s.market}</td>
                  <td className="px-4 py-3">{s.type}</td>
                  <td className="px-4 py-3">{s.interval}</td>
                  <td className="px-4 py-3 text-slate-600 tabular-nums">{s.last}</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <button className="size-8 hover:bg-slate-100 rounded inline-flex items-center justify-center">
                      <MoreHorizontal className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{selected} — Price Preview</CardTitle>
          <p className="text-xs text-slate-500">Last 40 days · open / high / low / close / volume</p>
        </CardHeader>
        <CardContent>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <LineChart data={priceData}>
                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={["dataMin - 2", "dataMax + 2"]} />
                <Tooltip />
                <Line type="monotone" dataKey="close" stroke="#0f172a" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader><DialogTitle>Add Symbol</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5"><Label>Ticker</Label><Input placeholder="e.g. NVDA" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Market</Label>
                <Select defaultValue="nasdaq"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="nasdaq">NASDAQ</SelectItem><SelectItem value="nyse">NYSE</SelectItem><SelectItem value="crypto">Crypto</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Asset Type</Label>
                <Select defaultValue="stock"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="stock">Stock</SelectItem><SelectItem value="crypto">Crypto</SelectItem><SelectItem value="forex">Forex</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Interval</Label>
                <Select defaultValue="1d"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="1d">1d</SelectItem><SelectItem value="1h">1h</SelectItem><SelectItem value="15m">15m</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Source</Label>
                <Select defaultValue="yahoo"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="yahoo">Yahoo Finance</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)} className="bg-slate-900 hover:bg-slate-800">Add Symbol</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
