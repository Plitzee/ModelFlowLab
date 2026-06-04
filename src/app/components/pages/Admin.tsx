import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { StatusBadge } from "../shell";

const USERS = [
  { name: "Jane Analyst", email: "jane@fints.io", role: "Admin", status: "active" as const, at: "2024-08-12" },
  { name: "Tom Liu", email: "tom@fints.io", role: "Analyst", status: "active" as const, at: "2025-01-23" },
  { name: "Mia Chen", email: "mia@fints.io", role: "Analyst", status: "active" as const, at: "2025-04-02" },
  { name: "Raj Patel", email: "raj@fints.io", role: "Viewer", status: "pending" as const, at: "2026-04-30" },
  { name: "Old User", email: "old@fints.io", role: "Viewer", status: "failed" as const, at: "2023-11-08" },
];

const LOGS = [
  { user: "Jane A.", action: "create_dataset", res: "AAPL Daily 5Y", at: "2026-05-10 13:42", meta: { rows: 1257 } },
  { user: "Tom L.", action: "run_forecast", res: "BTC Daily / ARIMA", at: "2026-05-10 11:20", meta: { horizon: 14 } },
  { user: "system", action: "crawl_market_data", res: "AAPL", at: "2026-05-10 07:00", meta: { rows: 1 } },
  { user: "Jane A.", action: "change_role", res: "raj@fints.io → Viewer", at: "2026-05-09 16:11", meta: {} },
];

export function AdminPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>User Management</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-slate-500 bg-slate-50">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.email} className="border-t border-slate-100">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <Avatar className="size-7"><AvatarFallback className="bg-slate-200 text-xs">{u.name.split(" ").map(s=>s[0]).join("")}</AvatarFallback></Avatar>
                    {u.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs ${u.role === "Admin" ? "bg-slate-900 text-white" : u.role === "Analyst" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-3 text-slate-600 tabular-nums">{u.at}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">Change Role</Button>
                      <Button size="sm" variant="outline">Disable</Button>
                      <Button size="sm" variant="outline">Reset PW</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Audit Logs</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {LOGS.map((l, i) => (
            <div key={i} className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
              <div>
                <div className="text-sm">
                  <span className="text-slate-900">{l.user}</span>{" "}
                  <span className="text-slate-500">·</span>{" "}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{l.action}</code>{" "}
                  <span className="text-slate-700">{l.res}</span>
                </div>
                <div className="text-xs text-slate-500 mt-0.5 font-mono">{JSON.stringify(l.meta)}</div>
              </div>
              <div className="text-xs text-slate-500 tabular-nums whitespace-nowrap">{l.at}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
