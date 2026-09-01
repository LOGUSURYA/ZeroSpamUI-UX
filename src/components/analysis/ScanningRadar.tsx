import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Radar, CheckCircle2 } from 'lucide-react';

interface ScanningRadarProps {
  statusText?: string;
}

const SCAN_STEPS = [
  'Parsing RFC 5322 Headers & Sender Identity...',
  'Computing Levenshtein Brand Similarity Matrix...',
  'Inspecting Domain Entropy & Subdomain Stacking...',
  'Extracting & Validating URL Protocols & Paths...',
  'Evaluating Urgency & Threat Social Engineering Language...',
  'Extracting Indicators of Compromise (IOCs)...',
  'Normalizing Risk Weights & Generating Final SOC Verdict...',
];

export const ScanningRadar: React.FC<ScanningRadarProps> = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < SCAN_STEPS.length - 1 ? prev + 1 : prev));
    }, 280);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center select-none">
      {/* Radar Animation Container */}
      <div className="relative w-40 h-40 flex items-center justify-center mb-6">
        {/* Concentric Rings */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/20" />
        <div className="absolute inset-4 rounded-full border border-cyan-500/30" />
        <div className="absolute inset-8 rounded-full border border-cyan-500/40" />
        <div className="absolute inset-12 rounded-full border border-cyan-500/60" />

        {/* Crosshairs */}
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-cyan-500/20" />
        <div className="absolute inset-y-0 left-1/2 w-[1px] bg-cyan-500/20" />

        {/* Radar Sweep Arc */}
        <div className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(6,182,212,0.4)_360deg)]" />

        {/* Center Shield Icon */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="relative z-10 p-3 rounded-full bg-cyan-950/80 border border-cyan-400 shadow-cyber-glow"
        >
          <Shield className="w-8 h-8 text-cyan-400" />
        </motion.div>
      </div>

      <h3 className="text-base font-bold text-slate-100 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
        <Radar className="w-5 h-5 text-cyan-400 animate-spin" /> ZEROSPAM SOC FORENSIC SCAN IN PROGRESS
      </h3>

      {/* Dynamic scan step progress ticker */}
      <div className="h-6 flex items-center justify-center font-mono text-xs text-cyan-300">
        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-cyan-400 animate-pulse" />
        <span>{SCAN_STEPS[currentStep]}</span>
      </div>

      <div className="w-64 h-1.5 bg-[#132744] rounded-full mt-4 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
          initial={{ width: '10%' }}
          animate={{ width: `${((currentStep + 1) / SCAN_STEPS.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
};
