import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IndicatorDto } from '../../types/analysis';
import { getSeverityColor } from '../../utils/risk';
import { useToast } from '../../context/ToastContext';
import { 
  ShieldAlert, 
  Globe, 
  Mail, 
  Link2, 
  Key, 
  Clock, 
  Paperclip, 
  Layers, 
  Copy, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

interface IndicatorCardProps {
  indicator: IndicatorDto;
  index: number;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({ indicator, index }) => {
  const [expanded, setExpanded] = useState(true);
  const { success } = useToast();

  const getIndicatorIcon = () => {
    switch (indicator.indicatorType) {
      case 'BRAND_SIMILARITY':
        return <Layers className="w-4 h-4 text-purple-400" />;
      case 'DOMAIN':
        return <Globe className="w-4 h-4 text-blue-400" />;
      case 'SENDER':
        return <Mail className="w-4 h-4 text-cyan-400" />;
      case 'URL':
        return <Globe className="w-4 h-4 text-rose-400" />;
      case 'LINK':
        return <Link2 className="w-4 h-4 text-red-400" />;
      case 'KEYWORD':
        return <Key className="w-4 h-4 text-amber-400" />;
      case 'URGENCY':
        return <Clock className="w-4 h-4 text-orange-400" />;
      case 'ATTACHMENT':
        return <Paperclip className="w-4 h-4 text-pink-400" />;
      default:
        return <ShieldAlert className="w-4 h-4 text-cyan-400" />;
    }
  };

  const copyEvidence = () => {
    const textToCopy = `Indicator: ${indicator.indicatorName}\nSeverity: ${indicator.severity}\nEvidence: ${indicator.evidence || indicator.description}`;
    navigator.clipboard.writeText(textToCopy);
    success('Forensic indicator evidence copied to clipboard');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="glass-card overflow-hidden hover:border-cyan-500/40 transition-all group"
    >
      <div className="p-4 flex items-start justify-between gap-3 bg-[#0C182B]">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="p-2 rounded-lg bg-[#050B14] border border-[#1E3A5F] shrink-0 mt-0.5">
            {getIndicatorIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h4 className="font-semibold text-slate-100 text-sm tracking-tight truncate">
                {indicator.indicatorName}
              </h4>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getSeverityColor(indicator.severity)}`}>
                {indicator.severity}
              </span>
              <span className="text-[10px] font-mono text-slate-400 bg-[#050B14] px-1.5 py-0.5 rounded border border-[#1E3A5F]">
                +{indicator.score} pts
              </span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
              {indicator.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={copyEvidence}
            title="Copy Evidence"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-[#132744] transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-[#132744] transition-colors"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="px-4 pb-4 pt-2 bg-[#081220]/60 border-t border-[#1E3A5F]/40 space-y-2 text-xs"
        >
          {indicator.detectedValue && (
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-semibold text-slate-400 shrink-0">Detected Value:</span>
              <span className="font-mono text-cyan-300 bg-[#050B14] px-2 py-0.5 rounded border border-[#1E3A5F] break-all">
                {indicator.detectedValue}
              </span>
            </div>
          )}

          <div className="p-2.5 rounded-lg bg-[#050B14]/80 border border-slate-800 text-slate-300">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Forensic Evidence
            </span>
            <p className="font-mono text-[11px] text-slate-200 leading-relaxed">
              {indicator.evidence || indicator.description}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
