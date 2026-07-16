import React, { useState } from "react";
import { AlertTriangle, CheckCircle, XCircle, Filter, RefreshCw, Bell } from "lucide-react";

const ALARMS = [
  { id: 1, severity: "critical", system: "Transformer TR-5", message: "Oil temperature exceeded 80°C threshold", time: "12:48 PM", status: "Active" },
  { id: 2, severity: "warning", system: "Feeder F2", message: "Load approaching 90% capacity", time: "12:41 PM", status: "Active" },
  { id: 3, severity: "warning", system: "Busduct BUS-3", message: "Phase imbalance detected > 5%", time: "12:30 PM", status: "Active" },
  { id: 4, severity: "info", system: "UPS Systems", message: "Battery health check completed", time: "11:55 AM", status: "Resolved" },
  { id: 5, severity: "info", system: "LT Kiosk K-4", message: "Scheduled maintenance reminder", time: "11:30 AM", status: "Resolved" },
  { id: 6, severity: "critical", system: "Wing B — Floor 14", message: "AHU-2 fault: supply temperature sensor offline", time: "10:22 AM", status: "Resolved" },
  { id: 7, severity: "warning", system: "33kV Source", message: "Power factor dropped below 0.92", time: "09:14 AM", status: "Resolved" },
  { id: 8, severity: "info", system: "Modbus Gateway", message: "Telemetry sync delay > 5s", time: "08:50 AM", status: "Resolved" },
];

const SEV_CONFIG = {
  critical: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-100", dot: "bg-rose-500", badge: "bg-rose-100 text-rose-700" },
  warning:  { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100", dot: "bg-amber-400", badge: "bg-amber-100 text-amber-700" },
  info:     { bg: "bg-blue-50",  text: "text-blue-700",  border: "border-blue-100",  dot: "bg-blue-400",  badge: "bg-blue-100 text-blue-700"  },
};

export default function AlarmsPage() {
  const [filter, setFilter] = useState("all");

  const active   = ALARMS.filter(a => a.status === "Active");
  const resolved = ALARMS.filter(a => a.status === "Resolved");

  const displayed = filter === "all"
    ? ALARMS
    : filter === "active"
    ? active
    : resolved;

  return (
    <div className="h-full bg-slate-50 overflow-auto font-sans">
      <div className="max-w-5xl mx-auto px-6 py-6 space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Alarm Console</h1>
            <p className="text-sm text-slate-500 mt-1">Active faults and historical alarm log</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50">
            <RefreshCw className="w-4 h-4 text-slate-400" />
            Refresh
          </button>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-rose-100 rounded-xl p-4 shadow-sm flex items-center gap-4">
            <div className="p-2.5 bg-rose-50 rounded-xl"><XCircle className="w-5 h-5 text-rose-500" /></div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Critical</p>
              <p className="text-2xl font-bold text-rose-600">{active.filter(a => a.severity === "critical").length}</p>
            </div>
          </div>
          <div className="bg-white border border-amber-100 rounded-xl p-4 shadow-sm flex items-center gap-4">
            <div className="p-2.5 bg-amber-50 rounded-xl"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Warnings</p>
              <p className="text-2xl font-bold text-amber-600">{active.filter(a => a.severity === "warning").length}</p>
            </div>
          </div>
          <div className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm flex items-center gap-4">
            <div className="p-2.5 bg-emerald-50 rounded-xl"><CheckCircle className="w-5 h-5 text-emerald-500" /></div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Resolved Today</p>
              <p className="text-2xl font-bold text-emerald-600">{resolved.length}</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 pb-px">
          {[
            { id: "all", label: `All (${ALARMS.length})` },
            { id: "active", label: `Active (${active.length})` },
            { id: "resolved", label: `Resolved (${resolved.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${
                filter === tab.id
                  ? "text-indigo-600 border-b-2 border-indigo-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Alarms Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Severity</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">System</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Message</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayed.map(alarm => {
                const c = SEV_CONFIG[alarm.severity];
                const isActive = alarm.status === "Active";
                return (
                  <tr key={alarm.id} className={`hover:bg-slate-50 transition-colors ${isActive ? "" : "opacity-60"}`}>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${c.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                        {alarm.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-800">{alarm.system}</td>
                    <td className="px-4 py-3.5 text-slate-600">{alarm.message}</td>
                    <td className="px-4 py-3.5 text-slate-400 font-mono text-xs">{alarm.time}</td>
                    <td className="px-4 py-3.5">
                      {isActive ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" /> Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Resolved
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <footer className="text-xs text-slate-400 text-center py-2 font-medium">
          © 2026 Arcot Industries · Alarm Console
        </footer>
      </div>
    </div>
  );
}
