import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend: number;
  icon: React.ReactNode;
  delay?: number;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, trend, icon, delay = 0 }) => {
  const isPositive = trend >= 0;

  return (
    <div
      className="relative group p-6 rounded-3xl bg-white dark:bg-brand-card/40 backdrop-blur-md border border-slate-200 dark:border-white/5 hover:border-brand-teal/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-brand-black/50 overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Glow Background */}
      <div className="absolute -inset-1 bg-gradient-to-br from-brand-teal/0 via-brand-teal/0 to-brand-teal/5 group-hover:via-brand-teal/10 transition-all duration-500 rounded-3xl" />

      <div className="relative z-10 flex justify-between items-start">
        <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-2xl text-brand-teal group-hover:text-brand-gold transition-colors duration-300 border border-slate-200 dark:border-white/5">
          {icon}
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal' : 'bg-red-500/10 dark:bg-red-500/20 text-red-500 dark:text-red-400'}`}>
          <span>{Math.abs(trend)}%</span>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="font-manrope text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide transition-colors">{label}</h3>
        <p className="font-mont font-bold text-3xl text-slate-800 dark:text-white mt-1 group-hover:text-brand-teal dark:group-hover:text-brand-gold transition-colors duration-300">{value}</p>
      </div>

      {/* Decorative accent */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-teal/5 blur-2xl rounded-full translate-y-8 translate-x-8 group-hover:bg-brand-gold/10 transition-colors duration-500" />
    </div>
  );
};
