import React from 'react';
import { UrlDto } from '../../types/analysis';
import { Globe, Lock, Unlock, AlertTriangle, ShieldCheck } from 'lucide-react';

interface UrlAnalysisCardProps {
  urls: UrlDto[];
}

export const UrlAnalysisCard: React.FC<UrlAnalysisCardProps> = ({ urls }) => {
  if (!urls || urls.length === 0) {
    return (
      <div className="glass-card p-6 text-center text-slate-400 text-xs">
        No embedded URLs identified in this submission.
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-3.5 bg-[#0C182B] border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <h3 className="font-bold text-slate-100 text-sm">Hyperlink Forensic Analysis</h3>
        </div>
        <span className="text-xs font-mono text-slate-400">{urls.length} target(s) analyzed</span>
      </div>

      <div className="divide-y divide-[#1E3A5F]/50">
        {urls.map((url, idx) => (
          <div key={idx} className="p-4 space-y-2 hover:bg-[#132744]/20 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {url.isHttps ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                      <Lock className="w-3 h-3" /> HTTPS
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-950/60 border border-red-800/60 px-2 py-0.5 rounded animate-pulse">
                      <Unlock className="w-3 h-3" /> HTTP (INSECURE)
                    </span>
                  )}

                  <span className="font-mono text-xs text-slate-400 font-semibold truncate">
                    Domain: <span className="text-slate-200">{url.domain || 'N/A'}</span>
                  </span>
                </div>

                <div className="font-mono text-xs text-cyan-300 break-all bg-[#050B14] p-2 rounded border border-[#1E3A5F]">
                  {url.url}
                </div>
              </div>

              <div className="shrink-0 text-right">
                <div className="text-[10px] text-slate-400 font-mono">RISK SCORE</div>
                <div className={`text-lg font-black font-mono ${url.riskScore >= 80 ? 'text-red-400' : url.riskScore >= 50 ? 'text-orange-400' : 'text-emerald-400'}`}>
                  {url.riskScore}/100
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Assessment:</span>
              <span className="text-slate-300">{url.reason}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
