import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  BrainCircuit, 
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useFacility } from '../context/FacilityContext';

const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      isActive 
        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    )}
  >
    <Icon size={18} />
    <span className="text-[11px] font-bold uppercase tracking-widest">{label}</span>
    {to === '/insights' && (
      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
    )}
  </NavLink>
);

export const Layout = () => {
  const { lastUpdated } = useFacility();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="w-full md:w-64 border-r border-slate-200 bg-white p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2 px-2">
          <div className="p-1.5 bg-slate-900 rounded-lg">
            <Activity className="text-white" size={16} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">UrbanFlow<span className="text-slate-400 font-light">AI</span></h1>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/map" icon={MapIcon} label="Spatial Load" />
          <NavItem to="/insights" icon={BrainCircuit} label="AI Insights" />
        </nav>

        <div className="mt-auto p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Efficiency</span>
            <ArrowUpRight size={12} className="text-emerald-500" />
          </div>
          <div className="text-lg font-light">94.2%</div>
          <div className="w-full bg-slate-200 h-1 mt-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full w-[94%]" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-6">
             <div className="hidden sm:block">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none">Facility ID</span>
              <span className="text-xs font-bold text-slate-900 uppercase">MUNICIPAL_HUB_01</span>
            </div>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none">System Status</span>
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                Core Active
              </span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold leading-none mb-1">Local Time</p>
            <p className="text-xs font-mono font-bold">{lastUpdated.toLocaleTimeString()}</p>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8 lg:p-12">
          <Outlet />
        </div>

        <footer className="px-8 py-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-[9px] text-slate-400 font-medium tracking-[0.15em] uppercase gap-4 bg-white">
          <div>Dataset Sync: Real-time Sensors + Mobile Beacon API</div>
          <div className="flex space-x-8">
            <span>Security: encrypted enclave</span>
            <span>Build: 4.2.0-STABLE</span>
          </div>
        </footer>
      </main>
    </div>
  );
};
