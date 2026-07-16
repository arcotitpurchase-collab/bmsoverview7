import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Zap,
  Activity,
  TrendingDown,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Cpu,
  Thermometer,
  Droplets,
  Wind,
  BarChart2,
  Server,
  Network,
} from "lucide-react";

// ─── Helpers ───────────────────────────────────────────────────────────────────
const generateTrend = (base, points = 12) =>
  Array.from({ length: points }, (_, i) => ({
    t: i,
    v: Math.max(0, base + (Math.random() - 0.48) * base * 0.18),
  }));

const fmt = (n) =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(Math.round(n));

// ─── KPI Card ──────────────────────────────────────────────────────────────────
function KpiCard({ label, value, unit, sub, trend, color = "indigo", icon: Icon }) {
  const colors = {
    indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100", stroke: "#6366f1", fill: "#6366f1" },
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100", stroke: "#10b981", fill: "#10b981" },
    amber: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", stroke: "#f59e0b", fill: "#f59e0b" },
    rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100", stroke: "#f43f5e", fill: "#f43f5e" },
  };
  const c = colors[color];
  const sparkData = useMemo(() => generateTrend(Number(value) || 80), []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
        {Icon && (
          <div className={`p-2 rounded-lg ${c.bg} ${c.text} border ${c.border}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div>
        <div className="flex items-end gap-1">
          <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
          {unit && <span className="text-sm font-semibold text-slate-500 mb-1">{unit}</span>}
        </div>
        {sub && (
          <span className="text-xs text-slate-400 font-medium">{sub}</span>
        )}
      </div>
      <div className="h-12">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData}>
            <Area
              type="monotone"
              dataKey="v"
              stroke={c.stroke}
              fill={c.fill}
              fillOpacity={0.12}
              strokeWidth={1.5}
              isAnimationActive={false}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 text-xs font-semibold ${trend >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
          {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}% vs yesterday
        </div>
      )}
    </div>
  );
}

// ─── Flow Stage Row ─────────────────────────────────────────────────────────────
function FlowRow({ stage, incoming, outgoing, loss, efficiency, today }) {
  const pct = Math.min(100, efficiency);
  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors group">
      <td className="py-3 px-4">
        <span className="font-semibold text-slate-800 text-sm">{stage}</span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="font-mono text-sm text-slate-700">{incoming} kW</span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="font-mono text-sm text-slate-700">{outgoing} kW</span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="font-mono text-sm text-amber-600">{loss} kW</span>
      </td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${pct >= 95 ? "bg-emerald-500" : pct >= 85 ? "bg-amber-400" : "bg-rose-500"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-slate-600 w-10 text-right">{pct}%</span>
        </div>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
          {today.toLocaleString()} kWh
        </span>
      </td>
    </tr>
  );
}

// ─── System Health Card ─────────────────────────────────────────────────────────
function HealthCard({ system, status, detail, alert }) {
  const ok = status === "Normal" || status === "Online" || status === "Healthy";
  return (
    <div className="flex items-center justify-between py-3 px-4 rounded-lg border border-slate-100 hover:border-slate-200 bg-white transition-colors">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${ok ? "bg-emerald-500" : alert ? "bg-rose-500" : "bg-amber-400"}`} />
        <span className="text-sm font-semibold text-slate-700">{system}</span>
      </div>
      <div className="text-right">
        <span className={`text-xs font-bold uppercase tracking-wide ${ok ? "text-emerald-600" : alert ? "text-rose-600" : "text-amber-600"}`}>
          {status}
        </span>
        {detail && <p className="text-[10px] text-slate-400 mt-0.5">{detail}</p>}
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
export default function OverviewPage() {
  const navigate = useNavigate();

  // Live-updating power flow data
  const initialFlow = [
    { stage: "33kV Source", incoming: 1120, outgoing: 1085, today: 18420 },
    { stage: "33kV Feeder", incoming: 1085, outgoing: 1040, today: 17680 },
    { stage: "Transformer", incoming: 1040, outgoing: 980, today: 16940 },
    { stage: "LT Kiosk", incoming: 980, outgoing: 935, today: 15720 },
    { stage: "LT Busduct", incoming: 935, outgoing: 900, today: 14980 },
    { stage: "PCC Main", incoming: 900, outgoing: 850, today: 14160 },
    { stage: "Wing A", incoming: 425, outgoing: 402, today: 7080 },
    { stage: "Wing B", incoming: 425, outgoing: 410, today: 7420 },
  ];

  const [flowData, setFlowData] = useState(initialFlow);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFlowData((prev) =>
        prev.map((r) => {
          const inc = Math.max(40, r.incoming + Math.floor(Math.random() * 21) - 10);
          const out = Math.min(inc - 5, Math.max(35, r.outgoing + Math.floor(Math.random() * 17) - 8));
          return { ...r, incoming: inc, outgoing: out, today: r.today + Math.floor(out / 75) };
        })
      );
      setTick((t) => t + 1);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const totals = useMemo(() => {
    const inc = flowData[0].incoming;
    const out = flowData.slice(-2).reduce((s, x) => s + x.outgoing, 0);
    const loss = inc - out;
    const eff = Math.round((out / inc) * 100);
    const today = flowData.reduce((s, x) => s + x.today, 0);
    return { inc, out, loss, eff, today };
  }, [flowData]);

  // Monthly bar data
  const monthlyData = useMemo(() =>
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((m) => ({
      m,
      kwh: Math.floor(420000 + Math.random() * 80000),
    })), []);

  // Hourly trend
  const hourlyData = useMemo(() =>
    Array.from({ length: 24 }, (_, i) => ({
      h: `${i}h`,
      kw: Math.floor(700 + Math.sin(i / 3) * 200 + Math.random() * 80),
    })), []);

  return (
    <div className="h-full bg-slate-50 text-slate-900 font-sans overflow-auto">
      <div className="max-w-[1500px] mx-auto px-6 py-6 space-y-6">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Analytics Dashboard</h1>
            <p className="text-sm text-slate-500 mt-1">Live SCADA telemetry · Arcot IIoT 1.0</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg text-emerald-600 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live · {tick > 0 ? `Updated ${tick * 5}s ago` : "Connecting…"}
            </div>
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Topology View →
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <KpiCard label="Main Incoming" value={totals.inc} unit="kW" sub="33kV Source" trend={1.2} color="indigo" icon={Zap} />
          <KpiCard label="Final Output" value={totals.out} unit="kW" sub="Wing Delivery" trend={0.8} color="emerald" icon={Activity} />
          <KpiCard label="System Loss" value={totals.loss} unit="kW" sub="Distribution Loss" trend={-2.1} color="amber" icon={TrendingDown} />
          <KpiCard label="Efficiency" value={`${totals.eff}`} unit="%" sub="Source to Wing" trend={0.3} color="indigo" icon={TrendingUp} />
          <KpiCard label="Today Energy" value={fmt(totals.today)} unit="kWh" sub="Cumulative" trend={3.4} color="emerald" icon={BarChart2} />
        </div>

        {/* Middle Grid: Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Hourly Load Trend */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">24-Hour Load Profile</h2>
                <p className="text-xs text-slate-500 mt-0.5">System-wide demand in kW</p>
              </div>
              <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-1 rounded">Today</span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData}>
                  <defs>
                    <linearGradient id="loadGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="h" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} interval={3} />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={40} />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,.1)" }}
                    formatter={(v) => [`${v} kW`, "Load"]}
                  />
                  <Area type="monotone" dataKey="kw" stroke="#6366f1" strokeWidth={2} fill="url(#loadGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Energy Bar */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="mb-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Monthly Energy</h2>
              <p className="text-xs text-slate-500 mt-0.5">kWh consumed per month</p>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="m" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={40} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
                    formatter={(v) => [`${v.toLocaleString()} kWh`, "Energy"]}
                  />
                  <Bar dataKey="kwh" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Grid: Flow Table + Health */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">

          {/* Power Flow Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Power Flow — Stage Analysis</h2>
                <p className="text-xs text-slate-500 mt-0.5">Source to Wing energy distribution</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white border-b border-slate-200">
                  <tr>
                    {["Stage", "Incoming", "Outgoing", "Loss", "Efficiency", "Today (kWh)"].map((h) => (
                      <th key={h} className={`py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 ${h !== "Stage" ? "text-right" : "text-left"}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {flowData.map((row) => (
                    <FlowRow
                      key={row.stage}
                      stage={row.stage}
                      incoming={row.incoming}
                      outgoing={row.outgoing}
                      loss={row.incoming - row.outgoing}
                      efficiency={Math.round((row.outgoing / row.incoming) * 100)}
                      today={row.today}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Health Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">System Health</h2>
              <p className="text-xs text-slate-500 mt-0.5">Live subsystem status</p>
            </div>
            <div className="flex-1 p-4 space-y-2 overflow-y-auto max-h-[400px]">
              <HealthCard system="BLE Network" status="Online" detail="6 nodes connected" />
              <HealthCard system="33kV Source" status="Healthy" detail="1,120 kW incoming" />
              <HealthCard system="Transformers" status="Normal" detail="Oil temp: 62°C" />
              <HealthCard system="LT Kiosks" status="Online" detail="All breakers closed" />
              <HealthCard system="Busduct" status="Normal" detail="Phase balanced" />
              <HealthCard system="Fire Alarm" status="Normal" detail="0 active alarms" />
              <HealthCard system="Air Quality" status="Good" detail="CO₂: 620 ppm" />
              <HealthCard system="UPS Systems" status="Online" detail="Battery: 94%" />
              <HealthCard system="Chillers" status="Running" detail="2 of 3 active" />
              <HealthCard system="Modbus Gateway" status="Online" detail="Sync: 2s" />
            </div>

            {/* Summary Footer */}
            <div className="border-t border-slate-100 px-5 py-4 grid grid-cols-2 gap-3">
              <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 text-center">
                <CheckCircle className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">All Clear</p>
                <p className="text-[9px] text-emerald-600">10 / 10 Normal</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-center">
                <Activity className="w-4 h-4 text-indigo-500 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-slate-700 uppercase tracking-wide">Uptime</p>
                <p className="text-[9px] text-slate-600">99.8% this month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-4 text-slate-400 text-xs flex justify-between items-center font-medium">
          <p>© 2026 Arcot Industries. Analytics Dashboard.</p>
          <span>Powered by Arcot IIoT 1.0 · Live Telemetry</span>
        </footer>

      </div>
    </div>
  );
}