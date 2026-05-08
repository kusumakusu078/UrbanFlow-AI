import React from 'react';
import { Users, Clock, Zap, AlertTriangle, ArrowRight } from 'lucide-react';
import { useFacility } from '../context/FacilityContext';
import { StatCard } from '../components/StatCard';
import { ServicePointCard } from '../components/ServicePointCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { state, setSelectedPointId } = useFacility();

  // Get top 3 service points by queue length
  const criticalPoints = [...state.servicePoints]
    .sort((a, b) => b.queueLength - a.queueLength)
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Overview</h2>
            <h1 className="text-3xl font-light tracking-tight">Facility Performance</h1>
          </div>
          <div className="text-right">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block leading-none">Global Index</span>
             <span className="text-2xl font-mono">FLOW: 1.28</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Congestion Index" 
            value={state.globalMetrics.totalActiveUsers} 
            icon={Users} 
            color="bg-amber-400"
            trend="+12%"
          />
          <StatCard 
            title="Avg Wait Time" 
            value={Math.round(state.globalMetrics.avgGlobalWaitTime)} 
            unit="min"
            icon={Clock} 
            color="bg-slate-400"
          />
          <StatCard 
            title="Resource Efficiency" 
            value={state.globalMetrics.resourceEfficiency} 
            unit="%"
            icon={Zap} 
            color="bg-emerald-400"
          />
          <StatCard 
            title="Active Bottlenecks" 
            value={state.globalMetrics.bottleneckCount} 
            icon={AlertTriangle} 
            color={state.globalMetrics.bottleneckCount > 0 ? "bg-rose-500" : "bg-emerald-400"}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
             <h3 className="text-sm font-bold uppercase tracking-widest text-slate-700">Critical Priority Zones</h3>
             <Link to="/map" className="text-xs font-bold text-slate-400 hover:text-slate-900 flex items-center gap-1 transition-colors">
                View All <ArrowRight size={14} />
             </Link>
          </div>
          <div className="space-y-4">
            {criticalPoints.map(sp => (
              <ServicePointCard 
                key={sp.id} 
                sp={sp} 
                isSelected={false} 
                onSelect={() => {}} 
              />
            ))}
          </div>
        </section>

        <section className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between">
           <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-slate-400">Live AI Briefing</h3>
              <div className="space-y-6">
                 <div className="border-l-2 border-emerald-500 pl-6 py-1">
                    <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest mb-1">Operational State</p>
                    <p className="text-lg font-light leading-snug">The facility is currently operating at <span className="text-white font-bold">88% peak capacity</span>. Major congestions detected in Clinical zones.</p>
                 </div>
                 <div className="border-l-2 border-slate-700 pl-6 py-1">
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">Shift Prediction</p>
                    <p className="text-sm font-light text-slate-400">A surge in Administrative arrivals is expected in the next 15 minutes based on previous trends.</p>
                 </div>
              </div>
           </div>
           <Link 
            to="/insights" 
            className="mt-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-slate-100 transition-colors text-center"
           >
              Launch AI Optimizer
           </Link>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
