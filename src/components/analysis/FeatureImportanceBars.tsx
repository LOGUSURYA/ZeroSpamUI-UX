import React from 'react';
import { FeatureWeightDto } from '../../types/analysis';
import { Layers, Sparkles, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeatureImportanceBarsProps {
  features?: FeatureWeightDto[];
}

export const FeatureImportanceBars: React.FC<FeatureImportanceBarsProps> = ({ features }) => {
  if (!features || features.length === 0) return null;

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 bg-[#0C182B] border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <h3 className="font-bold text-slate-100 text-xs uppercase tracking-wider font-mono">
            Explainable AI (XAI) — Token Feature Attribution
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400">Bayesian Log-Odds Influence</span>
      </div>

      <div className="p-5 space-y-3 font-mono text-xs">
        {features.map((f, idx) => {
          const isThreat = f.polarity === 'THREAT';
          const maxWeight = 4.5;
          const barWidth = Math.min(100, Math.max(15, (Math.abs(f.weight) / maxWeight) * 100));

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-2.5 bg-[#050B14] rounded-lg border border-[#1E3A5F] space-y-1.5 hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isThreat ? 'bg-red-950/80 text-red-300 border border-red-800' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                  }`}>
                    {isThreat ? '+ Threat Token' : '- Benign Offset'}
                  </span>
                  <span className="font-bold text-slate-100 font-mono">"{f.feature}"</span>
                </div>

                <span className={`font-bold ${isThreat ? 'text-red-400' : 'text-emerald-400'}`}>
                  {isThreat ? `+${f.weight.toFixed(2)}` : `${f.weight.toFixed(2)}`}
                </span>
              </div>

              {/* Attribution Bar */}
              <div className="w-full bg-[#132744] h-1.5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${barWidth}%` }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`h-full ${
                    isThreat ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                  }`}
                />
              </div>

              <p className="font-sans text-[10px] text-slate-400 truncate">{f.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
