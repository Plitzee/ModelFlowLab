import { useState } from "react";
import { Plus, Cpu } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const MODELS = [
  { name: "ARIMA", key: "arima", type: "Statistical", version: "1.0", active: true, desc: "Auto-Regressive Integrated Moving Average" },
  { name: "Prophet", key: "prophet", type: "Statistical", version: "1.1", active: true, desc: "Additive model with seasonality" },
  { name: "LSTM", key: "lstm", type: "Deep Learning", version: "2.4", active: true, desc: "Long Short-Term Memory network" },
  { name: "GRU", key: "gru", type: "Deep Learning", version: "1.3", active: true, desc: "Gated Recurrent Unit" },
  { name: "Transformer", key: "transformer", type: "Deep Learning", version: "1.0", active: true, desc: "Attention-based architecture" },
  { name: "N-BEATS", key: "nbeats", type: "Deep Learning", version: "0.9", active: false, desc: "Neural basis expansion" },
  { name: "TFT", key: "tft", type: "Deep Learning", version: "0.8", active: false, desc: "Temporal Fusion Transformer" },
];

export function ModelsPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)} className="bg-slate-900 hover:bg-slate-800"><Plus className="size-4 mr-1" />Add Model</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MODELS.map((m) => (
          <Card key={m.key}>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                    <Cpu className="size-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="tracking-tight">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.type} · v{m.version}</div>
                  </div>
                </div>
                <Switch defaultChecked={m.active} />
              </div>
              <p className="text-sm text-slate-600">{m.desc}</p>
              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                <code className="bg-slate-100 px-2 py-0.5 rounded">{m.key}</code>
                <button className="text-emerald-600 hover:underline">Edit params</button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>All Models</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-slate-500 bg-slate-50">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Key</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Version</th>
                <th className="px-4 py-3">Default Params</th>
                <th className="px-4 py-3">Active</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m) => (
                <tr key={m.key} className="border-t border-slate-100">
                  <td className="px-4 py-3">{m.name}</td>
                  <td className="px-4 py-3"><code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{m.key}</code></td>
                  <td className="px-4 py-3">{m.type}</td>
                  <td className="px-4 py-3">v{m.version}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 font-mono truncate max-w-xs">{`{ "epochs": 50, "lr": 0.001 }`}</td>
                  <td className="px-4 py-3"><Switch defaultChecked={m.active} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl" aria-describedby={undefined}>
          <DialogHeader><DialogTitle>Add Model</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Model name</Label><Input placeholder="DeepAR" /></div>
              <div className="space-y-1.5"><Label>Model key</Label><Input placeholder="deepar" /></div>
              <div className="space-y-1.5"><Label>Type</Label><Input placeholder="Deep Learning" /></div>
              <div className="space-y-1.5"><Label>Version</Label><Input placeholder="0.1" /></div>
            </div>
            <div className="space-y-1.5"><Label>Description</Label><Input placeholder="Probabilistic forecasting with autoregressive RNN" /></div>
            <div className="space-y-1.5"><Label>Default params (JSON)</Label>
              <textarea className="w-full min-h-24 rounded-md border border-slate-200 p-2 text-sm font-mono" defaultValue={`{\n  "epochs": 30,\n  "lr": 0.001,\n  "batch_size": 32\n}`} />
            </div>
            <div className="flex items-center gap-2 text-sm"><Switch defaultChecked /> Active</div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)} className="bg-slate-900 hover:bg-slate-800">Save Model</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
