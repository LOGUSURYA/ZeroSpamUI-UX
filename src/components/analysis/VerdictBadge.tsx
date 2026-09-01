import React from 'react';
import { Verdict } from '../../types/analysis';
import { getVerdictColor } from '../../utils/risk';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

interface VerdictBadgeProps {
  verdict: Verdict;
  size?: 'sm' | 'md' | 'lg';
}

export const VerdictBadge: React.FC<VerdictBadgeProps> = ({ verdict, size = 'md' }) => {
  const style = getVerdictColor(verdict);

  const getIcon = () => {
    switch (verdict) {
      case 'PHISHING':
        return <ShieldAlert className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />;
      case 'HIGH_RISK':
      case 'SUSPICIOUS':
        return <AlertTriangle className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />;
      case 'SAFE':
      default:
        return <ShieldCheck className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />;
    }
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-xs',
    lg: 'px-4 py-1.5 text-sm',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider border shadow-sm ${style.badge} ${sizeClasses[size]}`}>
      {getIcon()}
      {verdict.replace('_', ' ')}
    </span>
  );
};
