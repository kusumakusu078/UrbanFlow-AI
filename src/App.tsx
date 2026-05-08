import React, { useState, useEffect, useCallback } from 'react';
import { 
  Users, 
  Clock, 
  Zap, 
  AlertTriangle, 
  RefreshCw, 
  BrainCircuit,
  TrendingUp,
  Activity,
  LayoutDashboard,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { generateInitialState, updateFacilityState } from './dataSimulator';
import { getOptimizationStrategies } from './geminiService';
import { FacilityState, AIRecommendation, ServicePoint } from './types';
import { cn } from './lib/utils';

// --- Sub-components ---

const StatCard = ({ title, value, unit, icon: Icon, color, trend }: { 
  title: string, value: string | number, unit?: string, icon: any, color: string, trend?: string 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
  >
    <div>
      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2">{title}</p>
      <div className="flex items-baseline space-x-2">
        <span className="text-4xl font-light tracking-tight">{value}</span>
        {unit && <span className="text-sm text-slate-400">{unit}</span>}
        {trend && (
          <span className={cn("text-sm font-bold ml-2", color.includes('rose') ? 'text-rose-500' : 'text-emerald-500')}>
            {trend}
          </span>
        )}
      </div>
    </div>
    {/* Minimalist visualization indicator from theme */}
    <div className="w-full bg-slate-100 h-1.5 mt-4 rounded-full overflow-hidden">
      <div className={cn("h-full transition-all duration-500", color.replace('bg-', 'bg-opacity-100 bg-'))} style={{ width: `${Math.min(100, Number(value) / (unit === '%' ? 1 : 1.5))}%` }}></div>
    </div>
  </motion.div>
);

const ServicePointCard = ({ sp, isSelected, onSelect }: { 
  sp: ServicePoint, isSelected: boolean, onSelect: () => void, key?: string 
}) => {
  const statusColors = {
    optimal: "bg-emerald-400",
    warning: "bg-amber-400",
    critical: "bg-rose-500"
  };

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className={cn(
        "cursor-pointer p-5 rounded-2xl border transition-all duration-200",
        isSelected ? "border-slate-400 ring-4 ring-slate-900/5 bg-white shadow-lg" : "border-slate-200 bg-white hover:border-slate-300",
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest block mb-1">{sp.category}</span>
          <h4 className="font-semibold text-slate-800 truncate text-base">{sp.name}</h4>
        </div>
        <div className={cn("w-2 h-2 rounded-full", statusColors[sp.status])} />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter block mb-0.5">Queue</span>
          <span className="text-xl font-light text-slate-900">{sp.queueLength}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter block mb-0.5">Wait</span>
          <span className="text-xl font-light text-slate-900">{Math.round(sp.predictedWaitTime)}<span className="text-xs ml-0.5 text-slate-400">m</span></span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users size={12} className="text-slate-300" />
          <span className="text-[10px] font-bold text-slate-500">{sp.currentStaff} STAFF</span>
        </div>
        <div className={cn(
          "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border",
          sp.status === 'optimal' ? "text-emerald-600 border-emerald-100 bg-emerald-50" :
          sp.status === 'warning' ? "text-amber-600 border-amber-100 bg-amber-50" :
          "text-rose-600 border-rose-100 bg-rose-50"
        )}>
          {sp.status}
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FacilityProvider } from './context/FacilityContext';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Map from './pages/Map';
import Insights from './pages/Insights';

export default function App() {
  return (
    <FacilityProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<Map />} />
            <Route path="/insights" element={<Insights />} />
            {/* Catch-all redirect to Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FacilityProvider>
  );
}

