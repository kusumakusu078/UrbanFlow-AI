import React from 'react';
import { motion } from 'motion/react';
import { Users } from 'lucide-react';
import { cn } from '../lib/utils';
import { ServicePoint } from '../types';

export const ServicePointCard = ({ sp, isSelected, onSelect }: { 
  sp: ServicePoint, isSelected: boolean, onSelect: () => void 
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
