import React from 'react';
import { motion } from 'framer-motion';
import { ScoreBreakdownDto } from '../../types/analysis';
import { Activity, Plus } from 'lucide-react';

interface ScoreBreakdownProps {
  breakdowns: ScoreBreakdownDto[];
  totalScore: number;
}

export const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ breakdowns, totalScore }) => {
  if (!breakdowns || breakdowns.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-[#050B14]/60 border border-[#1E3A5F] text-center text-xs text-slate-400">
        No significant threat weights triggered. Score normalized to baseline.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
        <span className="flex items-center gap-1.5 text-cyan-400">
          <Activity className="w-4 h-4" /> Scoring Weight Contributions
        </span>
        <span className="font-mono text-slate-400">Total: {totalScore}/100</span>
      </div>

      <div className="space-y-2">
        {breakdowns.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-2.5 rounded-lg bg-[#050B14]/80 border border-[#1E3A5F]/80 hover:border-cyan-500/40 transition-colors"
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-slate-200">{item.category}</span>
              <span className="inline-flex items-center text-xs font-bold font-mono text-red-400 bg-red-950/40 px-2 py-0.5 rounded border border-red-800/40">
                <Plus className="w-3 h-3 mr-0.5" />{item.points} pts
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
