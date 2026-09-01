import { Severity, Verdict } from '../types/analysis';

export const getVerdictColor = (verdict: Verdict) => {
  switch (verdict) {
    case 'PHISHING':
      return {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/30',
        glow: 'shadow-threat-glow',
        solidBg: 'bg-red-600',
        label: 'PHISHING DETECTED',
        badge: 'bg-red-950/80 text-red-300 border-red-500/50',
      };
    case 'HIGH_RISK':
      return {
        bg: 'bg-orange-500/10',
        text: 'text-orange-400',
        border: 'border-orange-500/30',
        glow: 'shadow-[0_0_20px_rgba(245,158,11,0.25)]',
        solidBg: 'bg-orange-600',
        label: 'HIGH RISK THREAT',
        badge: 'bg-orange-950/80 text-orange-300 border-orange-500/50',
      };
    case 'SUSPICIOUS':
      return {
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        border: 'border-amber-500/30',
        glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]',
        solidBg: 'bg-amber-600',
        label: 'SUSPICIOUS ANOMALY',
        badge: 'bg-amber-950/80 text-amber-300 border-amber-500/50',
      };
    case 'SAFE':
    default:
      return {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-400',
        border: 'border-emerald-500/30',
        glow: 'shadow-safe-glow',
        solidBg: 'bg-emerald-600',
        label: 'VERIFIED SAFE',
        badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50',
      };
  }
};

export const getSeverityColor = (severity: Severity) => {
  switch (severity) {
    case 'CRITICAL':
      return 'bg-red-500/20 text-red-300 border-red-500/50';
    case 'HIGH':
      return 'bg-orange-500/20 text-orange-300 border-orange-500/50';
    case 'MEDIUM':
      return 'bg-amber-500/20 text-amber-300 border-amber-500/50';
    case 'LOW':
    default:
      return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50';
  }
};

export const getScoreStrokeColor = (score: number) => {
  if (score >= 80) return '#EF4444'; // Red
  if (score >= 60) return '#F97316'; // Orange
  if (score >= 30) return '#F59E0B'; // Amber
  return '#10B981'; // Emerald
};
