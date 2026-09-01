import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Verdict } from '../../types/analysis';
import { getVerdictColor, getScoreStrokeColor } from '../../utils/risk';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

interface RiskGaugeProps {
  score: number;
  verdict: Verdict;
  size?: number;
  animate?: boolean;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({
  score,
  verdict,
  size = 200,
  animate = true,
}) => {
  const [currentScore, setCurrentScore] = useState(animate ? 0 : score);

  useEffect(() => {
    if (!animate) {
      setCurrentScore(score);
      return;
    }

    let start = 0;
    const duration = 1200; // ms
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = score / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.round(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [score, animate]);

  const verdictStyle = getVerdictColor(verdict);
  const strokeColor = getScoreStrokeColor(currentScore);

  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  // Use a 270 degree arc for gauge look
  const strokeDashoffset = circumference - (currentScore / 100) * (circumference * 0.75);

  const getVerdictIcon = () => {
    switch (verdict) {
      case 'PHISHING':
        return <ShieldAlert className="w-6 h-6 text-red-400 animate-pulse" />;
      case 'HIGH_RISK':
      case 'SUSPICIOUS':
        return <AlertTriangle className="w-6 h-6 text-amber-400" />;
      case 'SAFE':
      default:
        return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {/* Glow halo behind gauge */}
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-20 pointer-events-none"
          style={{ backgroundColor: strokeColor }}
        />

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-[135deg]"
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#132744"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            strokeLinecap="round"
          />

          {/* Animated Value Arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="mb-0.5">{getVerdictIcon()}</div>
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-extrabold tracking-tight font-mono text-white">
              {currentScore}
            </span>
            <span className="text-sm font-semibold text-slate-400 ml-1">/100</span>
          </div>
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase mt-0.5">
            RISK SCORE
          </span>
        </div>
      </div>

      {/* Verdict Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`mt-2 px-4 py-1.5 rounded-full border text-xs font-extrabold tracking-wider uppercase shadow-md ${verdictStyle.badge}`}
      >
        {verdictStyle.label}
      </motion.div>
    </div>
  );
};
