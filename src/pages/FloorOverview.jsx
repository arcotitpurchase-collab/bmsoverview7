// import React from "react";
// import { Link, useParams } from "react-router-dom";
// import { ArrowLeft, Building2, Activity, Cpu } from "lucide-react";
// import { clients } from "../data/bmsData";

// export default function FloorOverview() {
//   const { buildingId, floorId } = useParams();

//   const floorNumber = Number(floorId);
//   const startIndex = (floorNumber - 1) * 4;
//   const floorClients = clients.slice(startIndex, startIndex + 4);

//   return (
//     <main className="min-h-screen bg-white text-[#081F5C] flex flex-col font-sans">
      
//       {/* Header */}
//       <header className="sticky top-0 z-50 bg-[#081F5C] border-b-4 border-[#004AAD] px-6 py-4 text-white shadow-md">
//         <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center gap-4 justify-between">
//           <div className="flex items-center gap-4">
//             <Link
//               to={`/building/${buildingId}`}
//               className="inline-flex items-center gap-2 bg-[#004AAD] hover:bg-[#003b8a] text-white border border-blue-400 px-4 py-2.5 text-xs font-black transition-colors"
//             >
//               <ArrowLeft className="h-4 w-4" /> BACK
//             </Link>
//             <div>
//               <p className="text-[9px] font-black tracking-[0.3em] text-blue-300 uppercase">
//                 SCADA Floor Consoles
//               </p>
//               <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
//                 {buildingId.toUpperCase()} - Floor {floorId}
//               </h1>
//             </div>
//           </div>
          
//           <div className="flex items-center gap-3">
//             <span className="flex items-center gap-2 bg-[#05143C] border border-[#004AAD] px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-white">
//               <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
//               FLOOR ACTIVE
//             </span>
//           </div>
//         </div>
//       </header>

//       {/* Main content */}
//       <section className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        
//         {/* Info Banner */}
//         <div className="bg-slate-50 border border-slate-200 p-5 rounded-lg mb-8">
//           <span className="text-[10px] font-black text-[#004AAD] tracking-widest uppercase">Distribution Blueprint</span>
//           <h2 className="text-xl font-black tracking-wide text-[#081F5C] uppercase mt-1">
//             Floor {floorId} Tenant Distribution
//           </h2>
//           <p className="text-xs text-slate-500 font-semibold mt-1">
//             Active electricity draw and subsystem logs mapped for the 4 tenant client zones on this floor.
//           </p>
//         </div>

//         {/* 4 Client Zones Grid */}
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//           {floorClients.map((client, index) => {
//             const clientPowerKwh = 120 + index * 18;
//             return (
//               <Link
//                 key={client}
//                 to={`/building/${buildingId}/floor/${floorId}/client/${index + 1}`}
//                 className="group bg-[#081F5C] border-2 border-[#004AAD] p-6 text-white hover-lift rounded shadow-lg relative flex flex-col justify-between"
//               >
//                 {/* Visual panel header line */}
//                 <div className="absolute top-0 inset-x-0 h-[3px] bg-[#004AAD]" />
                
//                 <div>
//                   <div className="flex items-center justify-between mb-4">
//                     <div className="bg-[#05143C] p-2 border border-blue-900 rounded text-blue-200">
//                       <Building2 className="h-6 w-6" />
//                     </div>
//                     <span className="text-[9px] font-black text-[#00E5FF] tracking-wider uppercase bg-[#05143C] border border-blue-900 px-2 py-0.5">
//                       ZONE {index + 1}
//                     </span>
//                   </div>

//                   <h3 className="text-xl font-black tracking-wide group-hover:text-blue-200 transition-colors mb-4">
//                     {client}
//                   </h3>

//                   <div className="space-y-2 border-t border-blue-900/40 pt-3">
//                     <div className="flex justify-between items-center text-xs">
//                       <span className="text-blue-200 font-semibold">AHU / HVAC:</span>
//                       <span className="font-extrabold text-emerald-400">Running</span>
//                     </div>
//                     <div className="flex justify-between items-center text-xs">
//                       <span className="text-blue-200 font-semibold">Lighting Board:</span>
//                       <span className="font-extrabold text-white">ON</span>
//                     </div>
//                     <div className="flex justify-between items-center text-xs">
//                       <span className="text-blue-200 font-semibold">Power Load:</span>
//                       <span className="font-extrabold text-white">{clientPowerKwh} kW</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-6 border-t border-blue-900/40 pt-3 flex items-center justify-between">
//                   <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
//                     <Activity className="h-4 w-4" />
//                     Healthy
//                   </div>
//                   <span className="text-[9px] font-black bg-[#004AAD] text-white px-2 py-1 border border-blue-400">
//                     DIAGNOSTICS
//                   </span>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>

//         {/* Console helper */}
//         <div className="mt-8 bg-[#05143C] border-l-4 border-[#004AAD] p-5 text-white">
//           <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
//             <Cpu className="h-4 w-4 text-[#00E5FF]" /> TECHNICAL MANUAL
//           </h4>
//           <p className="text-xs text-blue-200 mt-2 leading-relaxed">
//             Selecting any of the tenant consoles above will open the specific zone telemetry drawer, revealing detailed logs on frequency, peak demand, room temperature, CO₂ parts-per-million, and energy performance metrics.
//           </p>
//         </div>

//       </section>

//       {/* Footer System Diagnostics */}
//       <footer className="bg-slate-100 border-t border-slate-200 py-6 px-6 text-slate-500 text-xs">
//         <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4 font-semibold">
//           <p>© 2026 Arcot Industries. All systems operational.</p>
//           <div className="flex items-center gap-2 text-emerald-600">
//             <span className="w-2 h-2 rounded-full bg-emerald-500" />
//             <span>Zone Feeders Connected</span>
//           </div>
//         </div>
//       </footer>
      
//     </main>
//   );
// }

import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Activity,
  Fan,
  Lightbulb,
  Gauge,
  Wind,
  Users,
  AlertTriangle,
} from "lucide-react";
import { clients } from "../data/bmsData";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const Sparkline = ({ color }) => {
  const data = Array.from({ length: 15 }, () => ({
    value: Math.floor(Math.random() * 40) + 40,
  }));
  return (
    <div className="h-10 w-full mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.15}
            strokeWidth={1.5}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function FloorOverview() {
  const { buildingId, floorId } = useParams();

  const floorNumber = Number(floorId);
  const startIndex = (floorNumber - 1) * 4;
  const floorClients = clients.slice(startIndex, startIndex + 4);

  const floorData = getSampleFloorRealtimeData(floorNumber);

  const floorMonitoring = [
    {
      title: "AHU / HVAC",
      icon: Fan,
      metrics: [
        ["Running AHUs", `${floorData.ahu.running} Units`],
        ["Stopped AHUs", `${floorData.ahu.stopped}`],
        ["Avg Temp", floorData.ahu.temperature],
        ["Humidity", floorData.ahu.humidity],
      ],
    },
    {
      title: "LDB / LIGHTING",
      icon: Lightbulb,
      metrics: [
        ["Active Zones", `${floorData.lighting.activeZones}`],
        ["Inactive Zones", `${floorData.lighting.inactiveZones}`],
        ["Load", floorData.lighting.load],
        ["Status", floorData.lighting.status],
      ],
    },
    {
      title: "EMS / ENERGY",
      icon: Gauge,
      metrics: [
        ["Energy Used", floorData.energy.kwh],
        ["Demand", floorData.energy.demand],
        ["PF", floorData.energy.pf],
        ["Voltage", floorData.energy.voltage],
        ["Current", floorData.energy.current],
      ],
    },
    {
      title: "AIR QUALITY",
      icon: Wind,
      metrics: [
        ["CO₂", floorData.air.co2],
        ["PM2.5", floorData.air.pm25],
        ["Temperature", floorData.ahu.temperature],
        ["Status", floorData.air.status],
      ],
    },
    {
      title: "TENANT ZONES",
      icon: Users,
      metrics: [
        ["Clients", `${floorClients.length}`],
        ["Occupied", `${floorData.tenants.occupied}`],
        ["Available", `${floorData.tenants.available}`],
        ["Status", floorData.tenants.status],
      ],
    },
    {
      title: "ALERTS",
      icon: AlertTriangle,
      metrics: [
        ["Active Alerts", `${floorData.alerts.count}`],
        ["Communication", floorData.alerts.communication],
        ["Health", floorData.alerts.health],
        ["Last Update", floorData.alerts.lastUpdate],
      ],
    },
  ];

  return (
    <div className="h-full bg-slate-50 text-slate-900 flex flex-col font-sans">
      <section className="flex-1 w-full max-w-7xl mx-auto px-6 py-6">
        
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
              {buildingId} - Floor {floorId}
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Active Tenant Zones & Telemetry • Live Sync
            </p>
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 bg-white border border-slate-200 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50">Generate Report</button>
             <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-indigo-700">Floor Diagnostics</button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[460px_1fr] gap-6">
          {/* Left Column: Floor Clients Data Table */}
          <div className="flex flex-col">
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[780px] overflow-hidden">
              <div className="px-4 py-4 border-b border-slate-200 bg-slate-50 shrink-0 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                  Floor {floorId} Zones
                </h3>
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">{floorClients.length} Zones</span>
              </div>

              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white sticky top-0 border-b border-slate-200 z-10 shadow-sm">
                    <tr>
                      <th className="px-4 py-3 text-[10px] font-bold tracking-wider uppercase text-slate-500">Zone</th>
                      <th className="px-4 py-3 text-[10px] font-bold tracking-wider uppercase text-slate-500">Status</th>
                      <th className="px-4 py-3 text-[10px] font-bold tracking-wider uppercase text-slate-500">Load</th>
                      <th className="px-4 py-3 text-[10px] font-bold tracking-wider uppercase text-slate-500 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {floorClients.map((client, index) => {
                      const zone = floorData.zones[index];
                      const isWarning = zone.health === "Warning";
                      return (
                        <tr key={client} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                               <div className="w-6 h-6 bg-slate-100 text-slate-600 rounded flex items-center justify-center text-xs font-bold shrink-0 border border-slate-200">
                                 Z{index + 1}
                               </div>
                               <div>
                                 <div className="font-semibold text-slate-800 truncate max-w-[120px]">{client}</div>
                                 <div className="text-[10px] text-slate-500 font-medium mt-0.5">HVAC: {zone.ahu}</div>
                               </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                             <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${isWarning ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                               <span className={`w-1.5 h-1.5 rounded-full ${isWarning ? 'bg-amber-500' : 'bg-emerald-500'}`} /> {zone.health}
                             </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="font-semibold text-slate-700">{zone.load}</span>
                          </td>
                          <td className="px-4 py-4 text-right">
                             <Link
                               to={`/building/${buildingId}/floor/${floorId}/client/${index + 1}`}
                               className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                             >
                               Details &rarr;
                             </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Live Data Cards */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                  Floor Telemetry
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Floor {floorId} Live Sensors
                </h3>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {floorMonitoring.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-3">
                      <div className="bg-slate-50 border border-slate-200 p-1.5 rounded text-indigo-600 shrink-0">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 truncate">
                        {item.title}
                      </h4>
                    </div>

                    <div className="space-y-1.5">
                      {item.metrics.map(([label, value]) => (
                        <div key={label} className="flex justify-between items-center text-[11px] gap-3 py-1">
                          <span className="font-medium text-slate-500 truncate">{label}</span>
                          <span className="font-semibold text-slate-900 whitespace-nowrap">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Sparkline color="#6366f1" />

                  <div className="mt-3 border-t border-slate-100 pt-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider">
                    <span className="text-slate-400">STATUS</span>
                    <span className="text-emerald-600 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/> NORMAL</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-4 text-slate-500 text-xs shrink-0 px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 font-semibold">
          <p>© 2026 Arcot Industries.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">System Integrity: 100%</span>
            <span>Refreshed: Live Telemetry</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

const getSampleFloorRealtimeData = (floorNumber) => {
  const baseLoad = 150 + floorNumber * 6;
  const hasAlert = floorNumber % 5 === 0;

  return {
    ahu: {
      running: 2 + (floorNumber % 3),
      stopped: hasAlert ? 1 : 0,
      temperature: `${22 + (floorNumber % 4)}°C`,
      humidity: `${45 + (floorNumber % 8)}%`,
    },
    lighting: {
      activeZones: 14 + (floorNumber % 5),
      inactiveZones: floorNumber % 3,
      load: `${18 + floorNumber} kW`,
      status: "ON",
    },
    energy: {
      kwh: `${2200 + floorNumber * 95} kWh`,
      demand: `${baseLoad} kW`,
      pf: hasAlert ? "0.96" : "0.98",
      voltage: `${430 + (floorNumber % 5)}V`,
      current: `${190 + floorNumber * 4}A`,
    },
    air: {
      co2: `${540 + floorNumber * 8} ppm`,
      pm25: `${10 + (floorNumber % 10)} μg/m³`,
      status: hasAlert ? "Moderate" : "Healthy",
    },
    tenants: {
      occupied: 4,
      available: 0,
      status: hasAlert ? "Attention" : "Healthy",
    },
    alerts: {
      count: hasAlert ? 1 : 0,
      communication: "Online",
      health: hasAlert ? "Warning" : "Normal",
      lastUpdate: "2 sec ago",
    },
    zones: [
      {
        ahu: "Running",
        lighting: "ON",
        load: `${Math.round(baseLoad * 0.24)} kW`,
        health: "Healthy",
      },
      {
        ahu: "Running",
        lighting: "ON",
        load: `${Math.round(baseLoad * 0.26)} kW`,
        health: "Healthy",
      },
      {
        ahu: hasAlert ? "Check" : "Running",
        lighting: "ON",
        load: `${Math.round(baseLoad * 0.25)} kW`,
        health: hasAlert ? "Warning" : "Healthy",
      },
      {
        ahu: "Running",
        lighting: "ON",
        load: `${Math.round(baseLoad * 0.25)} kW`,
        health: "Healthy",
      },
    ],
  };
};