import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Network, 
  ShieldAlert, 
  Settings, 
  LogOut, 
  Search,
  Bell
} from "lucide-react";

export default function AppShell({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("bmsLoggedIn");
    navigate("/auth");
  };

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/overview" },
    { label: "Topology", icon: Network, path: "/" },
    { label: "Alarms", icon: ShieldAlert, path: "/alarms" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ];

  const pathParts = location.pathname.split("/").filter(Boolean);
  
  const buildBreadcrumb = () => {
    if (location.pathname === "/") return "Main Topology";
    if (location.pathname === "/overview") return "Analytics Dashboard";
    if (pathParts[0] === "building" && pathParts.length === 2) return `Building / ${pathParts[1].toUpperCase()}`;
    if (pathParts[0] === "building" && pathParts[2] === "floor" && pathParts.length === 4) 
      return `${pathParts[1].toUpperCase()} / Floor ${pathParts[3]}`;
    if (pathParts.length >= 6) 
      return `${pathParts[1].toUpperCase()} / F${pathParts[3]} / Zone ${pathParts[5]}`;
    return pathParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" / ");
  };
  
  const breadcrumb = buildBreadcrumb();

  return (
    <div className="h-screen flex bg-slate-50 font-sans text-slate-900">
      {/* Left Sidebar */}
      <aside className="w-[64px] lg:w-[240px] bg-slate-900 flex flex-col transition-all duration-300 z-50">
        <div className="h-[60px] flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800 shrink-0">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-white tracking-wider shrink-0">
            AR
          </div>
          <span className="hidden lg:block ml-3 font-bold text-white tracking-widest uppercase text-sm">
            Arcot <span className="text-slate-400">IIoT</span>
          </span>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          <div className="hidden lg:block px-3 mb-2">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
              Navigation
            </span>
          </div>

          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-indigo-600 text-white" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="hidden lg:block text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-500 w-full transition-colors"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-[60px] bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-40 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <span className="text-slate-300">Arcot IIoT</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-700">{breadcrumb}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded text-emerald-600 border border-emerald-100 mr-4">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
               <span className="text-[10px] font-semibold tracking-widest uppercase">System Online</span>
            </div>

            <div className="relative hidden md:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="pl-9 pr-4 py-1.5 bg-slate-100 border-transparent rounded-md text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none w-[240px] transition-all"
              />
            </div>
            
            <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center overflow-hidden shrink-0 ml-2">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=4f46e5&color=fff" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto relative bg-slate-50">
          {children}
        </div>
      </div>
    </div>
  );
}
