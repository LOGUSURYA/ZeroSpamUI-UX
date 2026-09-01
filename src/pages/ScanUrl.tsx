import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { RiskGauge } from '../components/analysis/RiskGauge';
import { IndicatorCard } from '../components/analysis/IndicatorCard';
import { ScoreBreakdown } from '../components/analysis/ScoreBreakdown';
import { ScanningRadar } from '../components/analysis/ScanningRadar';
import { analysisService } from '../services/analysisService';
import { useToast } from '../context/ToastContext';
import { AnalysisResponse } from '../types/analysis';
import { Globe, Send, ShieldCheck, Lock, Unlock, Layers, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export const ScanUrl: React.FC = () => {
  const [url, setUrl] = useState('http://paypa1-login.com/verify');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const { success, error, warning } = useToast();

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      warning('Please enter a valid URL to scan');
      return;
    }

    try {
      setScanning(true);
      setResult(null);

      const res = await analysisService.scanUrl({ url: url.trim() });
      setTimeout(() => {
        setResult(res);
        setScanning(false);
        success(`URL scan completed: ${res.verdict} (${res.riskScore}/100)`);
      }, 800);
    } catch (err: any) {
      setScanning(false);
      error(err.message || 'Failed to scan URL');
    }
  };

  const sampleUrls = [
    { label: 'PayPal Lookalike HTTP', url: 'http://paypa1-login.com/verify' },
    { label: 'Microsoft 365 Lure', url: 'http://micros0ft-security-update.com/login' },
    { label: 'Raw IP Host Lure', url: 'http://192.168.1.100/secure-banking/auth' },
    { label: 'Amazon Prime Spoof', url: 'http://amaz0n-support-portal.net/invoice' },
    { label: 'Safe HTTPS Target', url: 'https://company.com/allhands-agenda' },
  ];

  return (
    <Layout title="Standalone URL Forensic Scanner" subtitle="Deep inspection of lookalike domains, TLS encryption status, raw IP hostnames, and credential harvesting paths.">
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* URL Input Form */}
        <div className="glass-card p-6">
          <form onSubmit={handleScan} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                Enter Target URL for Deep Inspection
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Globe className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/login or http://paypa1-login.com/verify"
                    className="cyber-input pl-10 font-mono text-xs"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={scanning}
                  className="cyber-button-primary text-xs px-6 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  {scanning ? 'Scanning...' : 'Scan URL'}
                </button>
              </div>
            </div>

            {/* Quick Sample URLs */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold text-slate-400">Quick Targets:</span>
              {sampleUrls.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setUrl(s.url)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#050B14] border border-[#1E3A5F] hover:border-cyan-400 text-slate-300 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Live Scanner Radar */}
        {scanning && (
          <div className="glass-card p-12">
            <ScanningRadar />
          </div>
        )}

        {/* Scan Results */}
        {result && !scanning && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex justify-center border-b md:border-b-0 md:border-r border-[#1E3A5F] pb-6 md:pb-0 md:pr-6">
                <RiskGauge
                  score={result.riskScore}
                  verdict={result.verdict}
                  size={200}
                />
              </div>

              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    URL FORENSIC VERDICT
                  </span>
                  <h3 className="text-lg font-bold text-slate-100 mt-0.5 font-mono break-all">
                    {result.summary}
                  </h3>
                </div>

                {result.brandSimilarity && (
                  <div className="p-3 rounded-lg bg-purple-950/40 border border-purple-800/60 flex items-start gap-2 text-xs">
                    <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2 font-bold text-purple-200">
                        <span>Brand Impersonation Target: {result.brandSimilarity.brand}</span>
                        <span className="font-mono text-[10px] bg-purple-900 px-1.5 py-0.2 rounded border border-purple-600">
                          {result.brandSimilarity.similarity}% Match
                        </span>
                      </div>
                      <p className="text-[11px] text-purple-300 mt-0.5">
                        {result.brandSimilarity.reason}
                      </p>
                    </div>
                  </div>
                )}

                <ScoreBreakdown
                  breakdowns={result.scoreBreakdown}
                  totalScore={result.riskScore}
                />

                <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/40 text-xs text-red-200 font-mono">
                  <span className="font-bold text-red-400 block mb-1">SOC Remediation</span>
                  {result.recommendation}
                </div>
              </div>
            </div>

            {/* Individual Detected Indicators */}
            {result.indicators.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono">
                  Detected URL Threat Indicators ({result.indicators.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.indicators.map((ind, idx) => (
                    <IndicatorCard key={idx} indicator={ind} index={idx} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </Layout>
  );
};
