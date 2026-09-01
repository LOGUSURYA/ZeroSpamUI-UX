import React from 'react';
import { CoercionVectorDto } from '../../types/analysis';
import { Activity, Clock, AlertTriangle, ShieldCheck, DollarSign, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface CoercionRadarChartProps {
  coercionVector?: CoercionVectorDto;
}

export const CoercionRadarChart: React.FC<CoercionRadarChartProps> = ({ coercionVector }) => {
  if (!coercionVector) return null;

  const metrics = [
    {
      name: 'Time Urgency & Scarcity',
      score: coercionVector.urgency,
      icon: Clock,
      color: 'from-amber-500 to-red-500',
      textColor: 'text-amber-400',
      description: 'Tight deadlines, immediate verification demands',
    },
    {
      name: 'Fear & Account Suspension',
      score: coercionVector.fearAndSuspension,
      icon: AlertTriangle,
      color: 'from-red-500 to-rose-600',
      textColor: 'text-red-400',
      description: 'Threats of termination, lockouts, legal penalties',
    },
    {
      name: 'Authority Impersonation',
      score: coercionVector.authorityImpersonation,
      icon: ShieldCheck,
      color: 'from-purple-500 to-indigo-500',
      textColor: 'text-purple-400',
      description: 'Mimicking IT Admin, CEO, Fraud Prevention Dept',
    },
    {
      name: 'Financial Baiting',
      score: coercionVector.financialLure,
      icon: DollarSign,
      color: 'from-emerald-500 to-cyan-500',
      textColor: 'text-emerald-400',
      description: 'Fake refunds, invoices, wire transfers, payment failures',
    },
  ];

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 bg-[#0C182B] border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <h3 className="font-bold text-slate-100 text-xs uppercase tracking-wider font-mono">
            Psychological Coercion Vector (NLP Pressure Analysis)
          </h3>
        </div>
        <span className="text-[10px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800">
          Dominant: {coercionVector.dominantVector.replace(/_/g, ' ')}
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className="p-3.5 bg-[#050B14] rounded-xl border border-[#1E3A5F] space-y-2 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${m.textColor}`} />
                  <span className="text-xs font-semibold text-slate-200">{m.name}</span>
                </div>
                <span className={`font-mono text-xs font-bold ${m.textColor}`}>
                  {m.score}%
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full bg-[#132744] h-1.5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${m.score}%` }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`h-full bg-gradient-to-r ${m.color}`}
                />
              </div>

              <p className="text-[10px] text-slate-400 truncate">{m.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
