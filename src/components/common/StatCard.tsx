import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'cyan' | 'red' | 'orange' | 'emerald' | 'purple';
  trend?: string;
  index?: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'cyan',
  trend,
  index = 0,
}) => {
  const colorMap = {
    cyan: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      iconColor: 'text-cyan-400',
      glow: 'hover:shadow-cyber-glow',
    },
    red: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/30',
      iconColor: 'text-red-400',
      glow: 'hover:shadow-threat-glow',
    },
    orange: {
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/30',
      iconColor: 'text-orange-400',
      glow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.25)]',
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      iconColor: 'text-emerald-400',
      glow: 'hover:shadow-safe-glow',
    },
    purple: {
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/30',
      iconColor: 'text-purple-400',
      glow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]',
    },
  };

  const style = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`glass-card p-5 ${style.glow} hover:border-cyan-500/50 flex items-start justify-between gap-4`}
    >
      <div className="flex-1 min-w-0">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
          {title}
        </span>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 tracking-tight">
          {value}
        </div>
        {(subtitle || trend) && (
          <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-400">
            {trend && <span className="font-mono text-cyan-400 font-semibold">{trend}</span>}
            {subtitle && <span>{subtitle}</span>}
          </div>
        )}
      </div>

      <div className={`p-3 rounded-xl ${style.bg} border ${style.border} shrink-0`}>
        <Icon className={`w-6 h-6 ${style.iconColor}`} />
      </div>
    </motion.div>
  );
};
