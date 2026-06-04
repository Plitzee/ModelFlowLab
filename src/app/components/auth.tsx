import { useState } from "react";
import { LineChart, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-slate-50">
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <div className="hidden lg:flex relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-12 flex-col justify-between overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 600 400">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path
            d="M0,280 C60,240 120,260 180,210 C240,160 300,200 360,170 C420,140 480,180 540,130 L600,110 L600,400 L0,400 Z"
            fill="url(#g1)"
          />
          <path
            d="M0,280 C60,240 120,260 180,210 C240,160 300,200 360,170 C420,140 480,180 540,130 L600,110"
            stroke="#10b981" strokeWidth="2" fill="none"
          />
          <path
            d="M0,300 C80,270 160,290 240,250 C320,210 400,240 480,200 L600,170"
            stroke="#06b6d4" strokeWidth="2" fill="none" strokeDasharray="6 6"
          />
        </svg>
        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
              <TrendingUp className="size-5 text-emerald-400" />
            </div>
            <span className="text-xl tracking-tight">FinTS Forecast</span>
          </div>
        </div>
        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs">
            <Sparkles className="size-3 text-emerald-400" /> AI-Powered
          </div>
          <h2 className="text-3xl tracking-tight leading-tight">
            AI-powered financial time series forecasting platform
          </h2>
          <p className="text-slate-300 max-w-md">
            Crawl Yahoo Finance data, build datasets, train models like LSTM, Prophet, Transformer, and forecast prices with confidence intervals.
          </p>
          <div className="flex gap-6 pt-4 text-sm text-slate-400">
            <div><span className="text-white">12+</span> models</div>
            <div><span className="text-white">5K+</span> tickers</div>
            <div><span className="text-white">99.9%</span> uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginPage({ onLogin, onGoRegister }: { onLogin: () => void; onGoRegister: () => void }) {
  const [email, setEmail] = useState("analyst@fints.io");
  const [password, setPassword] = useState("demo1234");
  return (
    <AuthShell>
      <div className="flex items-center gap-2 mb-8 lg:hidden">
        <div className="size-9 rounded-lg bg-slate-900 flex items-center justify-center">
          <TrendingUp className="size-5 text-emerald-400" />
        </div>
        <span className="tracking-tight">FinTS Forecast</span>
      </div>
      <h1 className="tracking-tight mb-2">Welcome back</h1>
      <p className="text-slate-500 mb-8">Sign in to continue to your forecasting workspace.</p>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onLogin();
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pw">Password</Label>
          <Input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Checkbox id="remember" defaultChecked />
            <Label htmlFor="remember" className="cursor-pointer">Remember me</Label>
          </div>
          <a className="text-sm text-emerald-600 hover:underline" href="#">Forgot password?</a>
        </div>
        <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800">Login</Button>
      </form>
      <div className="text-center mt-6 text-sm text-slate-500">
        Don't have an account?{" "}
        <button onClick={onGoRegister} className="text-emerald-600 hover:underline">Create an account</button>
      </div>
    </AuthShell>
  );
}

export function RegisterPage({ onRegister, onGoLogin }: { onRegister: () => void; onGoLogin: () => void }) {
  return (
    <AuthShell>
      <h1 className="tracking-tight mb-2">Create your account</h1>
      <p className="text-slate-500 mb-8">Start forecasting financial markets in minutes.</p>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onRegister();
        }}
      >
        <div className="space-y-2">
          <Label>Full name</Label>
          <Input placeholder="Jane Analyst" required />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input type="email" placeholder="you@company.com" required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" required />
          </div>
          <div className="space-y-2">
            <Label>Confirm</Label>
            <Input type="password" required />
          </div>
        </div>
        <p className="text-xs text-slate-500">
          By registering, you'll be assigned the <span className="text-slate-900">Analyst</span> role by default.
        </p>
        <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800">Register</Button>
      </form>
      <div className="text-center mt-6 text-sm text-slate-500">
        Already have an account?{" "}
        <button onClick={onGoLogin} className="text-emerald-600 hover:underline">Back to login</button>
      </div>
    </AuthShell>
  );
}
