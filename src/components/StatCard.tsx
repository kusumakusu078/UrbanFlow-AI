import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const StatCard = ({ title, value, unit, icon: Icon, color, trend }: { 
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
    <div className="w-full bg-slate-100 h-1.5 mt-4 rounded-full overflow-hidden">
      <div 
        className={cn("h-full transition-all duration-500", color.replace('bg-', 'bg-opacity-100 bg-'))} 
        style={{ width: `${Math.min(100, Number(value) / (unit === '%' ? 1 : 1.5))}%` }} 
      />
    </div>
  </motion.div>
);
