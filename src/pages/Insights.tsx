import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, RefreshCw, ChevronRight } from 'lucide-react';
import { useFacility } from '../context/FacilityContext';
import { cn } from '../lib/utils';

const Insights = () => {
  const { 
    state, 
    recommendations, 
    loadingAI, 
    runAIAnalysis, 
    selectedPointId 
  } = useFacility();

  const selectedPoint = state.servicePoints.find(p => p.id === selectedPointId);
  const chartData = selectedPointId ? state.historicalData[selectedPointId] : [];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Advanced Analytics</h2>
          <h1 className="text-3xl font-light tracking-tight">AI Optimization Hub</h1>
        </div>
        <button 
          onClick={runAIAnalysis}
          disabled={loadingAI}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl transition-all shadow-lg shadow-slate-900/10 disabled:opacity-50 text-[11px] font-bold uppercase tracking-[0.2em]"
        >
          {loadingAI ? <RefreshCw className="animate-spin" size={14} /> : <BrainCircuit size={14} />}
          <span>Refresh Analysis</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recommendation Engine */}
        <section className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-8 flex flex-col shadow-2xl">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-slate-400">Current Strategies</h2>
          
          <div className="space-y-8 flex-1">
            <AnimatePresence mode="popLayout">
              {loadingAI ? (
                <div className="space-y-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="animate-pulse flex flex-col gap-2">
                      <div className="h-2 bg-slate-800 rounded w-1/4" />
                      <div className="h-4 bg-slate-800 rounded w-full" />
                      <div className="h-3 bg-slate-800/50 rounded w-5/6" />
                    </div>
                  ))}
                </div>
              ) : recommendations.length > 0 ? (
                recommendations.map((rec, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "border-l-2 pl-6 py-1 group",
                      rec.impactScore > 80 ? "border-emerald-500" : "border-amber-400"
                    )}
                  >
                    <p className={cn(
                      "text-[9px] font-bold uppercase tracking-[0.15em] mb-2 px-2 py-0.5 inline-block rounded bg-slate-800",
                      rec.impactScore > 80 ? "text-emerald-400" : "text-amber-400"
                    )}>
                      {rec.type.replace('_', ' ')}
                    </p>
                    <h4 className="text-sm font-bold leading-relaxed text-slate-100 flex items-center justify-between group-hover:text-white transition-colors">
                      {rec.title}
                      <ChevronRight size={14} className="text-slate-700 group-hover:text-slate-400" />
                    </h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed mt-1">{rec.description}</p>
                    <div className="mt-3 flex items-center gap-4">
                       <span className="text-[10px] font-bold text-slate-500">IMPACT SCORE: {rec.impactScore}%</span>
                       <span className="text-[10px] font-bold text-slate-500">CONFIDENCE: {rec.confidence}%</span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-20 flex flex-col items-center">
                  <BrainCircuit size={40} className="text-slate-800 mb-4" />
                  <p className="text-slate-500 text-xs font-medium tracking-wide">Initializing Prediction Matrix...</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Detailed Trends */}
        <section className="lg:col-span-7 space-y-8">
           <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-700">Predictive Flow Model</h3>
                  <p className="text-xs text-slate-400 mt-1">Detailed analysis of <span className="text-slate-900 font-bold">{selectedPoint?.name}</span> historical and projected flux.</p>
                </div>
              </div>
              
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorQueue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#cbd5e1" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      interval={2}
                    />
                    <YAxis 
                      stroke="#cbd5e1" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', fontSize: '11px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="queueLength" 
                      stroke="#64748b" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorQueue)" 
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                 <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Arrival Rate</p>
                 <div className="text-2xl font-light">14.2<span className="text-xs ml-1 text-slate-400">p/min</span></div>
                 <div className="h-1 w-full bg-slate-50 mt-4 overflow-hidden rounded-full">
                    <div className="h-full bg-indigo-400 w-1/2" />
                 </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                 <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Completion Velocity</p>
                 <div className="text-2xl font-light">1.8<span className="text-xs ml-1 text-slate-400">min/tx</span></div>
                 <div className="h-1 w-full bg-slate-50 mt-4 overflow-hidden rounded-full">
                    <div className="h-full bg-emerald-400 w-3/4" />
                 </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Insights;
