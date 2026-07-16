// import React from "react";
// import { Link, useParams } from "react-router-dom";
// import { ArrowLeft, Fan, Lightbulb, Gauge, Thermometer, Zap, Cpu, CheckCircle } from "lucide-react";
// import { clients } from "../data/bmsData";

// function MetricRow({ label, value, tone = "default" }) {
//   const valueClass = tone === "healthy" ? "text-emerald-400" : "text-white";

//   return (
//     <div className="flex items-center justify-between border-b border-blue-900/30 py-3 text-sm">
//       <span className="font-semibold text-blue-200">{label}</span>
//       <strong className={`font-extrabold ${valueClass} text-base`}>{value}</strong>
//     </div>
//   );
// }

// function InstrumentPanel({ title, icon: Icon, children }) {
//   return (
//     <div className="bg-[#081F5C] border-2 border-[#004AAD] p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-between">
//       {/* Decorative metal panel top line */}
//       <div className="absolute top-0 inset-x-0 h-[3px] bg-[#004AAD]" />
      
//       <div>
//         <div className="flex items-center gap-3 mb-5 border-b border-blue-900/50 pb-3">
//           <div className="bg-[#05143C] p-2 border border-[#004AAD] rounded text-[#00E5FF]">
//             <Icon className="h-6 w-6" />
//           </div>
//           <h3 className="text-lg font-black tracking-widest uppercase">{title}</h3>
//         </div>
//         <div className="space-y-1">
//           {children}
//         </div>
//       </div>
      
//       <div className="mt-6 border-t border-blue-900/40 pt-3 flex items-center justify-between">
//         <span className="text-[9px] font-bold text-blue-300 uppercase">FEEDER TELEMETRY</span>
//         <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400">
//           <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> ONLINE
//         </span>
//       </div>
//     </div>
//   );
// }

// export default function ClientOverview() {
//   const { buildingId, floorId, clientId } = useParams();
//   const clientName = clients[Number(clientId) - 1] || "Client";

//   return (
//     <main className="min-h-screen bg-white text-[#081F5C] flex flex-col font-sans">
      
//       {/* Header */}
//       <header className="sticky top-0 z-50 bg-[#081F5C] border-b-4 border-[#004AAD] px-6 py-4 text-white shadow-md">
//         <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center gap-4 justify-between">
//           <div className="flex items-center gap-4">
//             <Link
//               to={`/building/${buildingId}/floor/${floorId}`}
//               className="inline-flex items-center gap-2 bg-[#004AAD] hover:bg-[#003b8a] text-white border border-blue-400 px-4 py-2.5 text-xs font-black transition-colors"
//             >
//               <ArrowLeft className="h-4 w-4" /> BACK
//             </Link>
//             <div>
//               <p className="text-[9px] font-black tracking-[0.3em] text-blue-300 uppercase">
//                 SCADA Client Console
//               </p>
//               <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
//                 {clientName}
//               </h1>
//             </div>
//           </div>
          
//           <div className="flex items-center gap-3">
//             <span className="flex items-center gap-2 bg-[#05143C] border border-[#004AAD] px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-white">
//               <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
//               {buildingId.toUpperCase()} - LEVEL {floorId}
//             </span>
//           </div>
//         </div>
//       </header>

//       {/* Main content */}
//       <section className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        
//         {/* Status Banner */}
//         <div className="bg-[#081F5C] border-2 border-[#004AAD] p-6 text-white shadow-xl mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="bg-[#05143C] p-3 border border-blue-900 rounded-full text-emerald-400">
//               <CheckCircle className="h-7 w-7" />
//             </div>
//             <div>
//               <span className="text-[10px] font-black text-blue-300 tracking-wider block uppercase">SYSTEM INTEGRITY LOG</span>
//               <h2 className="text-2xl font-black mt-0.5">All Subsystems Operational</h2>
//             </div>
//           </div>
//           <span className="bg-[#004AAD] border border-blue-400 text-white text-xs font-black px-4 py-2 tracking-widest uppercase inline-block text-center shadow">
//             LIVE FEEDS
//           </span>
//         </div>

//         {/* 5 Instrument Panels Grid */}
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
//           {/* AHU / Chillers */}
//           <InstrumentPanel title="AHU / Chillers" icon={Fan}>
//             <MetricRow label="AHU-1 State" value="Running" tone="healthy" />
//             <MetricRow label="AHU-2 State" value="Running" tone="healthy" />
//             <MetricRow label="Chilled Water Supply Temp" value="22°C" />
//             <MetricRow label="Return Loop Humidity" value="48%" />
//           </InstrumentPanel>

//           {/* LDB / Lighting */}
//           <InstrumentPanel title="LDB / Lighting" icon={Lightbulb}>
//             <MetricRow label="Lighting Zone A" value="ON" />
//             <MetricRow label="Lighting Zone B" value="ON" />
//             <MetricRow label="Lighting Zone C" value="OFF" />
//             <MetricRow label="Lighting Board Load" value="64%" />
//           </InstrumentPanel>

//           {/* EMS / Energy */}
//           <InstrumentPanel title="EMS / Energy" icon={Gauge}>
//             <MetricRow label="Active Energy Draw" value="2,430 kWh" />
//             <MetricRow label="Real-time Demand" value="128 kW" />
//             <MetricRow label="Current Power Factor" value="0.96" />
//             <MetricRow label="Bus Voltage Supply" value="415 V" />
//             <MetricRow label="Average Current Draw" value="186 A" />
//           </InstrumentPanel>

//           {/* Comfort Status */}
//           <InstrumentPanel title="Comfort Status" icon={Thermometer}>
//             <MetricRow label="Ambient Room Temp" value="23°C" />
//             <MetricRow label="CO₂ Concentration" value="620 ppm" />
//             <MetricRow label="Air Quality Index (AQI)" value="Good" tone="healthy" />
//           </InstrumentPanel>

//           {/* Power Quality */}
//           <InstrumentPanel title="Power Quality" icon={Zap}>
//             <MetricRow label="Grid Frequency" value="50 Hz" />
//             <MetricRow label="Apparent Demand" value="142 kVA" />
//             <MetricRow label="System Fault Alarm" value="None" tone="healthy" />
//           </InstrumentPanel>

//         </div>

//         {/* Diagnostics helper info */}
//         <div className="mt-8 bg-[#05143C] border-l-4 border-[#004AAD] p-5 text-white">
//           <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
//             <Cpu className="h-4 w-4 text-[#00E5FF]" /> SCADA INSTRUMENTS DIAGNOSTIC
//           </h4>
//           <p className="text-xs text-blue-200 mt-2 leading-relaxed">
//             Telemetry is polled continuously. This panel displays localized electrical distribution data specifically isolated to the {clientName} console grid. Report anomalies directly to the facility command desk.
//           </p>
//         </div>

//       </section>

//       {/* Footer System Diagnostics */}
//       <footer className="bg-slate-100 border-t border-slate-200 py-6 px-6 text-slate-500 text-xs">
//         <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4 font-semibold">
//           <p>© 2026 Arcot Industries. All systems operational.</p>
//           <div className="flex items-center gap-2 text-emerald-600">
//             <span className="w-2 h-2 rounded-full bg-emerald-500" />
//             <span>Telemetry Calibrated</span>
//           </div>
import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Fan,
  Lightbulb,
  Gauge,
  Thermometer,
  Zap,
  Wifi,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { clients } from "../data/bmsData";

export default function ClientOverview() {
  const { buildingId, floorId, clientId } = useParams();

  const floorNumber = Number(floorId);
  const clientNumber = Number(clientId);

  const startIndex = (floorNumber - 1) * 4;
  const clientName =
    clients[startIndex + clientNumber - 1] || `Client ${clientId}`;

  const clientData = getSampleClientRealtimeData(floorNumber, clientNumber);
  const hasAlert = clientData.alerts.count > 0;
  
  const [activeTab, setActiveTab] = React.useState("power");

  return (
    <div className="h-full bg-slate-50 text-slate-900 flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1500px] mx-auto px-4 py-6">
        
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
              {clientName}
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Building {buildingId.toUpperCase()} • Floor {floorId} • Zone {clientId}
            </p>
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 bg-white border border-slate-200 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50">Generate Invoice</button>
             <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-indigo-700">Client Settings</button>
          </div>
        </div>

        {/* Status Banner */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-full ${
                hasAlert ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
              }`}
            >
              {hasAlert ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <CheckCircle className="h-5 w-5" />
              )}
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-500 tracking-wider block uppercase">
                Client Status
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {hasAlert ? "Attention Required" : "All Systems Normal"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <SummaryBox label="Demand" value={clientData.energy.demand} />
            <SummaryBox label="Temperature" value={clientData.comfort.roomTemp} />
            <SummaryBox label="Power Factor" value={clientData.energy.pf} />
            <SummaryBox label="Active Alerts" value={clientData.alerts.count} />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mb-5 border-b border-slate-200 pb-px">
          {[
            { id: 'power', label: 'Power & Energy' },
            { id: 'hvac', label: 'HVAC & Comfort' },
            { id: 'diagnostics', label: 'System Diagnostics' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? "text-indigo-600 border-b-2 border-indigo-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activeTab === 'power' && (
            <>
              <InstrumentPanel title="EMS / Energy" icon={Gauge}>
                <MetricRow label="Energy Consumption" value={clientData.energy.kwh} />
                <MetricRow label="Demand Limit" value={clientData.energy.demand} />
                <MetricRow label="Apparent Energy" value={clientData.energy.kva} />
                <MetricRow label="Power Factor" value={clientData.energy.pf} />
                <MetricRow label="Average Voltage" value={clientData.energy.voltage} />
                <MetricRow label="Average Current" value={clientData.energy.current} />
              </InstrumentPanel>

              <InstrumentPanel title="LDB / Lighting" icon={Lightbulb}>
                <MetricRow label="Zone A" value={clientData.lighting.zoneA} />
                <MetricRow label="Zone B" value={clientData.lighting.zoneB} />
                <MetricRow label="Zone C" value={clientData.lighting.zoneC} />
                <MetricRow label="Lighting Load" value={clientData.lighting.load} />
                <MetricRow label="Control Mode" value={clientData.lighting.mode} />
              </InstrumentPanel>
            </>
          )}

          {activeTab === 'hvac' && (
            <>
              <InstrumentPanel title="AHU / HVAC" icon={Fan}>
                <MetricRow
                  label="AHU-1"
                  value={clientData.hvac.ahu1}
                  status={clientData.hvac.ahu1 === "Running" ? "healthy" : "warning"}
                />
                <MetricRow
                  label="AHU-2"
                  value={clientData.hvac.ahu2}
                  status={clientData.hvac.ahu2 === "Running" ? "healthy" : "warning"}
                />
                <MetricRow label="Supply Temperature" value={clientData.hvac.supplyTemp} />
                <MetricRow label="Return Temperature" value={clientData.hvac.returnTemp} />
                <MetricRow label="Humidity" value={clientData.hvac.humidity} />
              </InstrumentPanel>

              <InstrumentPanel title="Comfort / IAQ" icon={Thermometer}>
                <MetricRow label="Room Temperature" value={clientData.comfort.roomTemp} />
                <MetricRow label="CO₂ Concentration" value={clientData.comfort.co2} />
                <MetricRow label="PM2.5 Level" value={clientData.comfort.pm25} />
                <MetricRow
                  label="AQI Status"
                  value={clientData.comfort.aqi}
                  status={clientData.comfort.aqi === "Good" ? "healthy" : "warning"}
                />
                <MetricRow label="Estimated Occupancy" value={clientData.comfort.occupancy} />
              </InstrumentPanel>
            </>
          )}

          {activeTab === 'diagnostics' && (
            <>
              <InstrumentPanel title="Power Diagnostics" icon={Zap}>
                <MetricRow label="Line Frequency" value={clientData.power.frequency} />
                <MetricRow
                  label="Voltage Level"
                  value={clientData.power.voltageStatus}
                  status={clientData.power.voltageStatus === "Normal" ? "healthy" : "warning"}
                />
                <MetricRow
                  label="Load Status"
                  value={clientData.power.loadStatus}
                  status={clientData.power.loadStatus === "Normal" ? "healthy" : "warning"}
                />
                <MetricRow
                  label="System Fault Alarm"
                  value={clientData.power.faultAlarm}
                  status={clientData.power.faultAlarm === "None" ? "healthy" : "warning"}
                />
                <MetricRow label="Modbus Signal" value={clientData.power.communication} />
              </InstrumentPanel>

              <InstrumentPanel title="Network & Comms" icon={Wifi}>
                <MetricRow label="Energy Meter Link" value={clientData.communication.meterLink} />
                <MetricRow label="DDC Controller" value={clientData.communication.controllerLink} />
                <MetricRow label="Telemetry Sync" value={clientData.communication.lastUpdate} />
                <MetricRow label="Alert Count" value={clientData.alerts.count} />
                <MetricRow
                  label="Link Integrity"
                  value={clientData.alerts.health}
                  status={clientData.alerts.health === "Normal" ? "healthy" : "warning"}
                />
              </InstrumentPanel>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-4 px-6 text-slate-500 text-xs shrink-0">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 font-semibold">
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

function InstrumentPanel({ title, icon: Icon, children }) {
  return (
    <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between min-h-[250px]">
      <div>
        <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
          <div className="bg-slate-100 p-2 rounded text-slate-700">
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            {title}
          </h3>
        </div>
        <div className="space-y-2.5">{children}</div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-3 flex items-center justify-between text-[9px] font-bold tracking-wider uppercase text-slate-400">
        <span>TELEM</span>
        <span className="text-emerald-600">Online</span>
      </div>
    </div>
  );
}

function MetricRow({ label, value, status = "default" }) {
  const statusColor =
    status === "healthy"
      ? "text-emerald-600"
      : status === "warning"
      ? "text-amber-600"
      : "text-slate-950";

  return (
    <div className="flex justify-between items-center text-xs">
      <span className="text-slate-500">{label}</span>
      <span className={`font-semibold ${statusColor}`}>{value}</span>
    </div>
  );
}

function SummaryBox({ label, value }) {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-center min-w-[100px]">
      <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
        {label}
      </p>
      <h4 className="text-base font-bold text-slate-950 mt-1">{value}</h4>
    </div>
  );
}

function getSampleClientRealtimeData(floorNumber, clientNumber) {
  const seed = floorNumber * 10 + clientNumber;
  const hasAlert = seed % 6 === 0;

  const demand = 32 + seed * 2;
  const kva = Math.round(demand / 0.92);
  const current = 65 + seed * 3;

  return {
    hvac: {
      ahu1: "Running",
      ahu2: hasAlert ? "Check" : "Running",
      supplyTemp: `${20 + (seed % 4)}°C`,
      returnTemp: `${23 + (seed % 4)}°C`,
      humidity: `${45 + (seed % 10)}%`,
    },
    lighting: {
      zoneA: "ON",
      zoneB: "ON",
      zoneC: seed % 3 === 0 ? "OFF" : "ON",
      load: `${45 + (seed % 20)}%`,
      mode: "Auto",
    },
    energy: {
      kwh: `${1200 + seed * 85} kWh`,
      demand: `${demand} kW`,
      kva: `${kva} kVA`,
      pf: hasAlert ? "0.94" : "0.98",
      voltage: `${415 + (seed % 5)} V`,
      current: `${current} A`,
    },
    comfort: {
      roomTemp: `${22 + (seed % 4)}°C`,
      co2: `${560 + seed * 7} ppm`,
      pm25: `${10 + (seed % 12)} μg/m³`,
      aqi: hasAlert ? "Moderate" : "Good",
      occupancy: `${18 + (seed % 12)} Persons`,
    },
    power: {
      frequency: "50 Hz",
      voltageStatus: hasAlert ? "Low" : "Normal",
      loadStatus: hasAlert ? "High Load" : "Normal",
      faultAlarm: hasAlert ? "Load Warning" : "None",
      communication: "Online",
    },
    communication: {
      meterLink: "Online",
      controllerLink: "Online",
      lastUpdate: "2 sec ago",
    },
    alerts: {
      count: hasAlert ? 1 : 0,
      health: hasAlert ? "Warning" : "Normal",
    },
  };
}