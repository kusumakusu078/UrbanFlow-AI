import React from 'react';
import { useFacility } from '../context/FacilityContext';
import { ServicePointCard } from '../components/ServicePointCard';

const FacilityMap = () => {
  const { state, selectedPointId, setSelectedPointId } = useFacility();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Spatial Intelligence</h2>
          <h1 className="text-3xl font-light tracking-tight">Facility Spatial Load</h1>
        </div>
      </div>

      <section className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-700">Service Point Heatmap</h2>
            <p className="text-xs text-slate-400 mt-1">Select a zone to view detailed analytics in the Insights tab.</p>
          </div>
          <div className="flex space-x-6 text-[10px] font-bold uppercase">
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></span>Optimal</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-amber-400 mr-2"></span>Warning</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-rose-500 mr-2"></span>Critical</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {state.servicePoints.map(sp => (
            <ServicePointCard 
              key={sp.id} 
              sp={sp} 
              isSelected={selectedPointId === sp.id}
              onSelect={() => setSelectedPointId(sp.id)}
            />
          ))}
        </div>
      </section>

      {/* Blueprint Visual Element from theme */}
      <div className="h-64 border border-slate-200 bg-white rounded-3xl relative overflow-hidden p-8 shadow-sm">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-10">
          {[...Array(48)].map((_, i) => (
             <div key={i} className="border-r border-b border-slate-300" />
          ))}
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
           <div className="text-[9px] font-black text-slate-300 uppercase tracking-[0.5em] mb-4">Tactical Blueprint v2.1</div>
           <div className="flex gap-20">
              <div className="flex flex-col items-center">
                 <div className="w-32 h-32 bg-rose-500/10 rounded-full blur-2xl absolute -z-10" />
                 <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center text-[9px] text-white font-bold shadow-lg shadow-rose-900/20">ZONE A</div>
                 <span className="text-[10px] font-bold text-slate-400 mt-2">Congested</span>
              </div>
              <div className="flex flex-col items-center">
                 <div className="w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl absolute -z-10" />
                 <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-[9px] text-white font-bold">ZONE C</div>
                 <span className="text-[10px] font-bold text-slate-400 mt-2">Optimal</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityMap;
