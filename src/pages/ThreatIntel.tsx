import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { threatIntelService } from '../services/threatIntelService';
import { useToast } from '../context/ToastContext';
import { 
  Radar, 
  ShieldAlert, 
  Globe, 
  Layers, 
  Activity, 
  ExternalLink, 
  Copy, 
  Flame,
  Radio
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ThreatIntel: React.FC = () => {
  const [intel, setIntel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { success } = useToast();

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        setLoading(true);
        const data = await threatIntelService.getThreatIntel();
        setIntel(data);
      } catch (err: any) {
        console.error('Failed to load threat intelligence', err);
      } finally {
        setLoading(false);
      }
    };
    fetchIntel();
  }, []);

  const copyDomain = (domain: string) => {
    navigator.clipboard.writeText(domain);
    success(`Copied domain IOC: ${domain}`);
  };

  return (
    <Layout title="Threat Intelligence & Global Campaign Tracker" subtitle="Live telemetry monitoring active phishing infrastructure, deceptive typo-squatted domains, and brand lures.">
      <div className="space-y-6">
        {/* Banner */}
        <div className="glass-card p-5 bg-gradient-to-r from-[#0C182B] via-[#0E2240] to-[#0C182B] border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-400 text-cyan-400 shadow-cyber-glow">
              <Radar className="w-6 h-6 animate-spin" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider font-mono">
                  ZeroSpam Global Threat Grid
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE TELEMETRY
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Aggregating heuristic forensic signatures across enterprise email submissions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-300 bg-[#050B14] px-3 py-1.5 rounded-lg border border-[#1E3A5F]">
              External Connectors: Ready (VirusTotal / SafeBrowsing)
            </span>
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : (
          <>
            {/* Active Phishing Campaigns Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                Active Phishing Campaigns Identified ({intel?.activeCampaigns?.length || 0})
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {intel?.activeCampaigns?.map((camp: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="glass-card p-5 space-y-3 hover:border-cyan-500/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-slate-100 text-sm leading-tight">
                        {camp.name}
                      </h4>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                        camp.threatLevel === 'CRITICAL' ? 'bg-red-950/80 text-red-300 border-red-800' : 'bg-orange-950/80 text-orange-300 border-orange-800'
                      }`}>
                        {camp.threatLevel}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-300 font-sans">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Target Brand:</span>
                        <span className="font-semibold text-purple-300">{camp.targetBrand}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Primary Attack Vector:</span>
                        <span className="text-slate-200 text-right truncate max-w-[160px]">{camp.primaryVector}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Campaign Status:</span>
                        <span className="font-mono text-emerald-400 font-bold">{camp.status}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Top Malicious Lookalike Domains Table */}
            <div className="glass-card overflow-hidden">
              <div className="p-4 bg-[#0C182B] border-b border-[#1E3A5F] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <h3 className="font-bold text-slate-100 text-sm">
                    Known Malicious Lookalike & Phishing Domains
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">Threat Infrastructure Registry</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#081220] text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Domain Name</th>
                      <th className="py-3 px-4">Threat Type</th>
                      <th className="py-3 px-4">Observations</th>
                      <th className="py-3 px-4">Reputation Score</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E3A5F]/50 font-mono">
                    {intel?.topMaliciousDomains?.map((dom: any, idx: number) => (
                      <tr key={idx} className="hover:bg-[#132744]/40 transition-colors">
                        <td className="py-3 px-4 font-bold text-red-400 select-all">
                          {dom.domain}
                        </td>
                        <td className="py-3 px-4 font-sans text-slate-300">
                          {dom.category}
                        </td>
                        <td className="py-3 px-4 font-mono text-cyan-300">
                          {dom.threatCount} detected
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-300 border border-red-800 uppercase">
                            {dom.reputation}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => copyDomain(dom.domain)}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-cyan-600 hover:text-white text-slate-400 transition-colors"
                            title="Copy Domain IOC"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};
