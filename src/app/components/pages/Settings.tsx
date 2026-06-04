import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { StatusBadge } from "../shell";
import { Database, KeyRound, Bell, Palette, HardDrive, User } from "lucide-react";

export function SettingsPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><User className="size-4" />Profile</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue="Jane Analyst" /></div>
          <div className="space-y-1.5"><Label>Email</Label><Input defaultValue="jane@fints.io" /></div>
          <div className="space-y-1.5"><Label>Role</Label><Input disabled defaultValue="Analyst" /></div>
          <Button className="bg-slate-900 hover:bg-slate-800">Save Profile</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><KeyRound className="size-4" />Change Password</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5"><Label>Current password</Label><Input type="password" /></div>
          <div className="space-y-1.5"><Label>New password</Label><Input type="password" /></div>
          <div className="space-y-1.5"><Label>Confirm new password</Label><Input type="password" /></div>
          <Button className="bg-slate-900 hover:bg-slate-800">Update Password</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Database className="size-4" />API Settings</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5"><Label>API key</Label>
            <div className="flex gap-2"><Input defaultValue="sk_fints_••••••••••••3d4f" readOnly /><Button variant="outline">Rotate</Button></div>
          </div>
          <div className="space-y-1.5"><Label>Yahoo Finance API endpoint</Label><Input defaultValue="https://query2.finance.yahoo.com" /></div>
          <div className="space-y-1.5"><Label>Rate limit (req/min)</Label><Input defaultValue="60" /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="size-4" />Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between"><span className="text-sm">Forecast job completed</span><Switch defaultChecked /></div>
          <div className="flex items-center justify-between"><span className="text-sm">Crawl job failed</span><Switch defaultChecked /></div>
          <div className="flex items-center justify-between"><span className="text-sm">Daily digest email</span><Switch /></div>
          <div className="flex items-center justify-between"><span className="text-sm">System health alerts</span><Switch defaultChecked /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Palette className="size-4" />Theme</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <button className="border-2 border-emerald-500 rounded-md p-3 text-left">
              <div className="size-8 rounded bg-white border mb-2" />
              <div className="text-xs">Light</div>
            </button>
            <button className="border border-slate-200 rounded-md p-3 text-left hover:border-slate-300">
              <div className="size-8 rounded bg-slate-900 mb-2" />
              <div className="text-xs">Dark</div>
            </button>
            <button className="border border-slate-200 rounded-md p-3 text-left hover:border-slate-300">
              <div className="size-8 rounded bg-gradient-to-br from-white to-slate-900 mb-2" />
              <div className="text-xs">System</div>
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><HardDrive className="size-4" />Storage</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <div><div className="text-sm">MongoDB</div><div className="text-xs text-slate-500">mongodb://prod-cluster:27017</div></div>
            <StatusBadge status="active" />
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <div><div className="text-sm">Redis</div><div className="text-xs text-slate-500">redis://queue.prod:6379</div></div>
            <StatusBadge status="active" />
          </div>
          <div className="flex items-center justify-between py-2">
            <div><div className="text-sm">Model artifacts</div><div className="text-xs text-slate-500">s3://fints-artifacts/models/</div></div>
            <StatusBadge status="active" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
