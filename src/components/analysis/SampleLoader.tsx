import React from 'react';
import { SAMPLE_SCENARIOS } from '../../utils/constants';
import { EmailAnalysisRequest } from '../../types/analysis';
import { Sparkles, ShieldAlert, ShieldCheck } from 'lucide-react';

interface SampleLoaderProps {
  onSelectSample: (sample: EmailAnalysisRequest) => void;
}

export const SampleLoader: React.FC<SampleLoaderProps> = ({ onSelectSample }) => {
  return (
    <div className="p-4 rounded-xl bg-[#091526]/80 border border-[#1E3A5F] mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Quick Load Attack Scenarios & Decoys
          </span>
        </div>
        <span className="text-[11px] text-slate-400">1-Click Demonstration Pre-fills</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SAMPLE_SCENARIOS.map((scenario) => {
          const isSafe = scenario.type === 'SAFE';
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onSelectSample(scenario.data)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                isSafe
                  ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60 hover:bg-emerald-900/60 hover:border-emerald-500 shadow-sm'
                  : 'bg-[#102035] text-slate-200 border-[#1E3A5F] hover:border-cyan-400 hover:text-cyan-200 hover:shadow-cyber-sm'
              }`}
            >
              {isSafe ? (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
              )}
              <span>{scenario.name}</span>
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                  isSafe ? 'bg-emerald-900/80 text-emerald-200' : 'bg-red-950/80 text-red-300'
                }`}
              >
                {scenario.badge}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
