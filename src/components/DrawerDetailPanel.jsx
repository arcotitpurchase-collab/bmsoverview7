import React from "react";
import { useNavigate } from "react-router-dom";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import { CheckCircle, AlertTriangle, TrendingUp, TrendingDown, Zap, Activity } from "lucide-react";

// Small sparkline for each metric card
const Sparkline = ({ color = "#6366f1" }) => {
  const data = Array.from({ length: 16 }, () => ({
    v: Math.floor(Math.random() * 40) + 50,
  }));
  return (
    <div className="h-8 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            fill={color}
            fillOpacity={0.12}
            strokeWidth={1.5}
            isAnimationActive={false}
            dot={false}
          />
          <Tooltip
            contentStyle={{ display: "none" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// A single KPI metric card inside the drawer
function MetricCard({ label, value, unit, trend, color = "indigo" }) {
  const colorMap = {
    indigo: { text: "text-indigo-600", stroke: "#6366f1" },
    emerald: { text: "text-emerald-600", stroke: "#10b981" },
    amber: { text: "text-amber-600", stroke: "#f59e0b" },
    rose: { text: "text-rose-500", stroke: "#f43f5e" },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-2 shadow-sm">
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</span>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold text-slate-900 leading-none">{value}</span>
        {unit && <span className="text-xs font-semibold text-slate-400 mb-0.5">{unit}</span>}
      </div>
      <Sparkline color={c.stroke} />
      {trend !== undefined && (
        <div className={`flex items-center gap-1 text-[10px] font-semibold ${trend >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
          {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend >= 0 ? "+" : ""}{trend}% vs yesterday
        </div>
      )}
    </div>
  );
}

// A row in the sub-component table
function SubRow({ name, status, detail, value, onClick }) {
  const ok = status === "Online" || status === "Active" || status === "Healthy" || status === "Stable" || status === "OK";
  const warn = status === "Warning" || status === "Check";
  return (
    <tr
      className="border-b border-slate-100 hover:bg-indigo-50/40 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full shrink-0 ${ok ? "bg-emerald-500" : warn ? "bg-amber-400" : "bg-rose-500"}`} />
          <span className="text-sm font-semibold text-slate-800">{name}</span>
        </div>
        {detail && <p className="text-[10px] text-slate-400 pl-4 mt-0.5">{detail}</p>}
      </td>
      <td className="py-3 px-4">
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
          ok ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
          warn ? "bg-amber-50 text-amber-700 border border-amber-100" :
          "bg-rose-50 text-rose-700 border border-rose-100"
        }`}>
          {status}
        </span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="text-sm font-mono text-slate-600">{value}</span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className="text-xs text-indigo-500 group-hover:underline font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Details →
        </span>
      </td>
    </tr>
  );
}

// Progress bar row
function LoadBar({ label, value, max = 100, color = "bg-indigo-500" }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const barColor = pct > 85 ? "bg-rose-500" : pct > 70 ? "bg-amber-400" : "bg-indigo-500";
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-medium text-slate-600">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${barColor} transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/**
 * DrawerDetailPanel
 * 
 * A clean, professional alternative to the old flowchart popups.
 * 
 * Props:
 *  - title: string — component name
 *  - subtitle: string — description / location
 *  - status: "Online" | "Warning" | "Fault"
 *  - metrics: Array<{ label, value, unit, trend, color }>
 *  - subComponents: Array<{ name, status, detail, value }>
 *  - loads: Array<{ label, value }> — load/health bars
 *  - onSubClick: (name) => void
 */
export default function DrawerDetailPanel({
  title,
  subtitle,
  status = "Online",
  metrics = [],
  subComponents = [],
  loads = [],
  onSubClick,
}) {
  const navigate = useNavigate();
  const ok = status === "Online" || status === "Healthy" || status === "Stable";

  return (
    <div className="flex flex-col gap-5 p-5 bg-slate-50 min-h-full">

      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">{title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border ${
          ok
            ? "bg-emerald-50 text-emerald-700 border-emerald-100"
            : "bg-amber-50 text-amber-700 border-amber-100"
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`} />
          {status}
        </div>
      </div>

      {/* KPI Metrics Grid */}
      {metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>
      )}

      {/* Load / Health Bars */}
      {loads.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Load & Health</h3>
          {loads.map((l) => (
            <LoadBar key={l.label} label={l.label} value={l.value} />
          ))}
        </div>
      )}

      {/* Sub-Components Table */}
      {subComponents.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Sub-Components ({subComponents.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white border-b border-slate-100">
                <tr>
                  <th className="text-left px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Component</th>
                  <th className="text-left px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</th>
                  <th className="text-right px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Reading</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {subComponents.map((sc) => (
                  <SubRow
                    key={sc.name}
                    {...sc}
                    onClick={() => {
                      if (onSubClick) onSubClick(sc.name);
                      if (sc.path) navigate(sc.path);
                      else navigate("/overview");
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Footer note */}
      <div className="text-[10px] text-slate-400 text-center pb-2 font-medium tracking-wide">
        Arcot IIoT · Live Telemetry · {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}
