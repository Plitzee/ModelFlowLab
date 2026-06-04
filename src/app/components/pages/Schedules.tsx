import { useState } from "react";
import { Plus, CalendarClock } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { StatusBadge } from "../shell";

const SCHEDULES = [
  { name: "Daily Yahoo Finance Crawl", type: "crawl_market_data", cron: "0 7 * * *", tz: "Asia/Ho_Chi_Minh", last: "2026-05-10 07:00", next: "2026-05-11 07:00", active: true },
  { name: "Hourly BTC Crawl", type: "crawl_market_data", cron: "0 * * * *", tz: "UTC", last: "2026-05-10 13:00", next: "2026-05-10 14:00", active: true },
  { name: "Weekly LSTM Retrain", type: "run_forecast", cron: "0 2 * * 0", tz: "Asia/Ho_Chi_Minh", last: "2026-05-04 02:00", next: "2026-05-11 02:00", active: false },
];

export function SchedulesPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)} className="bg-slate-900 hover:bg-slate-800"><Plus className="size-4 mr-1" />Create Schedule</Button>
      </div>

      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
        <CardContent className="p-6 flex items-start justify-between gap-6 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
              <CalendarClock className="size-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="tracking-tight">Daily Yahoo Finance Crawl</span>
                <StatusBadge status="active" />
              </div>
              <p className="text-sm text-slate-600 mt-1">Automatically crawls AAPL, MSFT, GOOGL, TSLA, BTC-USD every day at 07:00 ICT</p>
              <div className="flex gap-4 mt-3 text-xs text-slate-600">
                <span><code className="bg-white px-1.5 py-0.5 rounded border border-slate-200">0 7 * * *</code></span>
                <span>TZ: Asia/Ho_Chi_Minh</span>
                <span>Interval: 1d</span>
              </div>
            </div>
          </div>
          <div className="text-right text-xs text-slate-600">
            <div>Last run: <span className="tabular-nums text-slate-900">2026-05-10 07:00</span></div>
            <div className="mt-1">Next run: <span className="tabular-nums text-emerald-700">2026-05-11 07:00</span></div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>All Schedules</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-slate-500 bg-slate-50">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Cron</th>
                <th className="px-4 py-3">Timezone</th>
                <th className="px-4 py-3">Last Run</th>
                <th className="px-4 py-3">Next Run</th>
                <th className="px-4 py-3">Active</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULES.map((s) => (
                <tr key={s.name} className="border-t border-slate-100">
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{s.type}</td>
                  <td className="px-4 py-3"><code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{s.cron}</code></td>
                  <td className="px-4 py-3">{s.tz}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-600">{s.last}</td>
                  <td className="px-4 py-3 tabular-nums text-emerald-700">{s.next}</td>
                  <td className="px-4 py-3"><Switch defaultChecked={s.active} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader><DialogTitle>Create Schedule</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5"><Label>Schedule name</Label><Input placeholder="Daily Yahoo Finance Crawl" /></div>
            <div className="space-y-1.5"><Label>Job type</Label>
              <Select defaultValue="crawl_market_data"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="crawl_market_data">crawl_market_data</SelectItem>
                  <SelectItem value="run_forecast">run_forecast</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Cron expression</Label><Input defaultValue="0 7 * * *" /></div>
              <div className="space-y-1.5"><Label>Timezone</Label>
                <Select defaultValue="vn"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vn">Asia/Ho_Chi_Minh</SelectItem>
                    <SelectItem value="utc">UTC</SelectItem>
                    <SelectItem value="ny">America/New_York</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5"><Label>Symbols</Label><Input defaultValue="AAPL, MSFT, GOOGL, TSLA, BTC-USD" /></div>
            <div className="space-y-1.5"><Label>Interval</Label>
              <Select defaultValue="1d"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="1d">1d</SelectItem><SelectItem value="1h">1h</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm"><Switch defaultChecked /> Active</div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)} className="bg-slate-900 hover:bg-slate-800">Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
