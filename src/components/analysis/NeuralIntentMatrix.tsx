import React from 'react';
import { MlAnalysisResultDto } from '../../types/analysis';
import { Brain, Cpu, Zap, ShieldCheck, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

interface NeuralIntentMatrixProps {
  mlAnalysis?: MlAnalysisResultDto;
}

export const NeuralIntentMatrix: React.FC<NeuralIntentMatrixProps> = ({ mlAnalysis }) => {
  if (!mlAnalysis) return null;

  const isHighThreat = mlAnalysis.mlProbability >= 0.70;
  const isSuspicious = mlAnalysis.mlProbability >= 0.40 && mlAnalysis.mlProbability < 0.70;

  const intentColorMap: Record<string, { label: string; color: string; border: string; bg: string }> = {
    CREDENTIAL_HARVESTING: {
      label: 'Credential Harvesting Attempt',
      color: 'text-red-400',
      border: 'border-red-500/50',
      bg: 'bg-red-950/60',
    },
    FINANCIAL_FRAUD: {
      label: 'Financial / Invoice Fraud Bait',
      color: 'text-orange-400',
      border: 'border-orange-500/50',
      bg: 'bg-orange-950/60',
    },
    MALWARE_DROPPER: {
      label: 'Malware Payload / Dropper',
      color: 'text-purple-400',
      border: 'border-purple-500/50',
      bg: 'bg-purple-950/60',
    },
    BUSINESS_EMAIL_COMPROMISE: {
      label: 'Business Email Compromise (BEC)',
      color: 'text-amber-400',
      border: 'border-amber-500/50',
      bg: 'bg-amber-950/60',
    },
    BENIGN_COMMUNICATION: {
      label: 'Benign Corporate Communication',
      color: 'text-emerald-400',
      border: 'border-emerald-500/50',
      bg: 'bg-emerald-950/60',
    },
    SOCIAL_ENGINEERING_LURE: {
      label: 'Social Engineering Phish',
      color: 'text-cyan-400',
      border: 'border-cyan-500/50',
      bg: 'bg-cyan-950/60',
    },
  };

  const intentInfo = intentColorMap[mlAnalysis.predictedIntent] || {
    label: mlAnalysis.predictedIntent.replace(/_/g, ' '),
    color: 'text-cyan-400',
    border: 'border-cyan-500/50',
    bg: 'bg-cyan-950/60',
  };

  const probabilityPercent = Math.round(mlAnalysis.mlProbability * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card overflow-hidden"
    >
      {/* Header Bar */}
      <div className="p-4 bg-gradient-to-r from-[#0C182B] via-[#0E2240] to-[#0C182B] border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-400/40 text-cyan-400 shadow-cyber-sm">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono font-bold text-xs tracking-wider text-slate-100 uppercase flex items-center gap-1.5">
              ML Phishing Intelligence Engine <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </h3>
            <span className="text-[10px] text-slate-400 font-sans">
              Bayesian N-Gram Classification & Neural Coercion Modeling
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#050B14] border border-[#1E3A5F] text-[11px] font-mono text-cyan-300">
          <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span>{mlAnalysis.intentConfidence}% Confidence</span>
        </div>
      </div>

      <div className="p-5 space-y-5 font-sans">
        {/* Probability & Intent Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Probability Gauge */}
          <div className="sm:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-[#050B14] border border-[#1E3A5F]">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
              ML Phishing Probability
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-3xl font-black font-mono tracking-tight ${
                isHighThreat ? 'text-red-400' : isSuspicious ? 'text-orange-400' : 'text-emerald-400'
              }`}>
                {probabilityPercent}%
              </span>
              <span className="text-xs font-mono text-slate-400">P(Threat)</span>
            </div>

            {/* Micro Progress Track */}
            <div className="w-full bg-[#132744] h-1.5 rounded-full mt-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${probabilityPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full ${
                  isHighThreat ? 'bg-gradient-to-r from-orange-500 to-red-500 shadow-threat-glow' :
                  isSuspicious ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                  'bg-gradient-to-r from-emerald-500 to-cyan-500'
                }`}
              />
            </div>
          </div>

          {/* Classified Intent */}
          <div className="sm:col-span-7 p-4 rounded-xl bg-[#081220] border border-[#1E3A5F] space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Predicted Threat Intent
            </span>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold font-mono ${intentInfo.bg} ${intentInfo.border} ${intentInfo.color}`}>
              {isHighThreat ? <ShieldAlert className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
              <span>{intentInfo.label}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Synthesized via TF-IDF statistical vectorizer and psychological pressure mapping.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
