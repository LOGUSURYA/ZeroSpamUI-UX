import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { SampleLoader } from '../components/analysis/SampleLoader';
import { ScanningRadar } from '../components/analysis/ScanningRadar';
import { RiskGauge } from '../components/analysis/RiskGauge';
import { IndicatorCard } from '../components/analysis/IndicatorCard';
import { IOCList } from '../components/analysis/IOCList';
import { UrlAnalysisCard } from '../components/analysis/UrlAnalysisCard';
import { EmailPreview } from '../components/analysis/EmailPreview';
import { ScoreBreakdown } from '../components/analysis/ScoreBreakdown';
import { NeuralIntentMatrix } from '../components/analysis/NeuralIntentMatrix';
import { CoercionRadarChart } from '../components/analysis/CoercionRadarChart';
import { FeatureImportanceBars } from '../components/analysis/FeatureImportanceBars';
import { ReportModal } from '../components/reports/ReportModal';
import { analysisService } from '../services/analysisService';
import { reportService } from '../services/reportService';
import { useToast } from '../context/ToastContext';
import { AnalysisResponse, EmailAnalysisRequest } from '../types/analysis';
import { ReportDto } from '../types/report';
import { 
  MailSearch, 
  Send, 
  Trash2, 
  FileText, 
  Layers, 
  ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AnalyzeEmail: React.FC = () => {
  const [senderEmail, setSenderEmail] = useState('security@paypa1-login.com');
  const [senderName, setSenderName] = useState('PayPal Security Support');
  const [subject, setSubject] = useState('Your account will be suspended!');
  const [body, setBody] = useState('Your account will be suspended due to suspicious activity.\nPlease verify your account immediately.\n\nTo restore full access, click the secure verification link:\nhttp://paypa1-login.com/verify');

  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [activeReport, setActiveReport] = useState<ReportDto | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);

  const { success, error, warning } = useToast();

  const handleSelectSample = (sample: EmailAnalysisRequest) => {
    setSenderEmail(sample.senderEmail);
    setSenderName(sample.senderName || '');
    setSubject(sample.subject || '');
    setBody(sample.body);
    success('Sample scenario loaded');
  };

  const handleClear = () => {
    setSenderEmail('');
    setSenderName('');
    setSubject('');
    setBody('');
    setAnalysisResult(null);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail.trim()) {
      warning('Please specify sender email address');
      return;
    }
    if (!body.trim()) {
      warning('Email body content cannot be empty');
      return;
    }

    try {
      setAnalyzing(true);
      setAnalysisResult(null);

      const res = await analysisService.analyzeEmail({
        senderEmail: senderEmail.trim(),
        senderName: senderName.trim() || undefined,
        subject: subject.trim() || undefined,
        body: body.trim(),
      });

      setTimeout(() => {
        setAnalysisResult(res);
        setAnalyzing(false);
        success(`Phishing analysis complete! Verdict: ${res.verdict} (${res.riskScore}/100)`);
      }, 900);
    } catch (err: any) {
      setAnalyzing(false);
      error(err.message || 'Analysis failed');
    }
  };

  const handleGenerateReport = async () => {
    if (!analysisResult) return;
    try {
      setGeneratingReport(true);
      const rep = await reportService.generateReport(analysisResult.analysisId);
      setActiveReport(rep);
      setIsReportModalOpen(true);
      success('Incident Report generated');
    } catch (err: any) {
      error(err.message || 'Failed to generate report');
    } finally {
      setGeneratingReport(false);
    }
  };

  return (
    <Layout title="Email Forensics Investigation Studio" subtitle="Execute deterministic heuristic analysis to detect brand impersonation, spoofed senders, and malicious payloads.">
      <div className="space-y-6">
        <SampleLoader onSelectSample={handleSelectSample} />

        {/* Input Form Panel */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between border-b border-[#1E3A5F] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <MailSearch className="w-5 h-5 text-cyan-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
                Suspicious Email Submission Workspace
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClear}
              className="cyber-button-secondary text-xs px-3 py-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Form
            </button>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Sender Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="e.g. security@paypa1-login.com"
                  className="cyber-input font-mono text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Sender Display Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. PayPal Security Support"
                  className="cyber-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Subject Header
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Your account will be suspended!"
                  className="cyber-input text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Full Message Body & Embedded URLs <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={7}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Paste the email message body and target links here..."
                className="cyber-input text-xs font-mono selection:bg-cyan-500/40"
                required
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={analyzing}
                className="cyber-button-primary text-xs px-8 py-3"
              >
                <Send className="w-4 h-4" />
                {analyzing ? 'Scanning Heuristics...' : 'Execute Comprehensive Forensics'}
              </button>
            </div>
          </form>
        </div>

        {/* Live Scanning Radar Display */}
        {analyzing && (
          <div className="glass-card p-12">
            <ScanningRadar />
          </div>
        )}

        {/* Forensic Results Dashboard */}
        {analysisResult && !analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Top Verdict & Risk Score Card */}
            <div className="glass-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 flex justify-center border-b lg:border-b-0 lg:border-r border-[#1E3A5F] pb-6 lg:pb-0 lg:pr-6">
                <RiskGauge
                  score={analysisResult.riskScore}
                  verdict={analysisResult.verdict}
                  size={210}
                />
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      INVESTIGATION ID: {analysisResult.analysisId}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-100 mt-0.5">
                      {analysisResult.summary}
                    </h3>
                  </div>

                  <button
                    onClick={handleGenerateReport}
                    disabled={generatingReport}
                    className="cyber-button-primary text-xs px-4 py-2"
                  >
                    <FileText className="w-4 h-4" />
                    {generatingReport ? 'Generating Report...' : 'Generate Incident Report'}
                  </button>
                </div>

                {/* Brand Impersonation Alert Banner */}
                {analysisResult.brandSimilarity && (
                  <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-800/60 flex items-start gap-3 text-xs">
                    <Layers className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2 font-bold text-purple-200">
                        <span className="text-sm">Brand Impersonation Detected: {analysisResult.brandSimilarity.brand}</span>
                        <span className="font-mono text-xs bg-purple-900 px-2 py-0.5 rounded border border-purple-600">
                          {analysisResult.brandSimilarity.similarity}% Match
                        </span>
                      </div>
                      <p className="text-xs text-purple-300 mt-1 leading-relaxed">
                        {analysisResult.brandSimilarity.reason}
                      </p>
                    </div>
                  </div>
                )}

                {/* Score Breakdown Progress Bars */}
                <ScoreBreakdown
                  breakdowns={analysisResult.scoreBreakdown}
                  totalScore={analysisResult.riskScore}
                />

                {/* Recommended Response */}
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/40 text-xs text-red-200 leading-relaxed font-mono">
                  <span className="font-bold text-red-400 uppercase tracking-wider block mb-1">
                    SOC Quarantine & Response Playbook
                  </span>
                  {analysisResult.recommendation}
                </div>
              </div>
            </div>

            {/* Machine Learning & NLP Intelligence Section */}
            {analysisResult.mlAnalysis && (
              <div className="space-y-4">
                <NeuralIntentMatrix mlAnalysis={analysisResult.mlAnalysis} />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <CoercionRadarChart coercionVector={analysisResult.mlAnalysis.coercionVector} />
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <FeatureImportanceBars features={analysisResult.mlAnalysis.featureImportance} />
                  </div>
                </div>
              </div>
            )}

            {/* Email Artifact & Keyword Highlighter */}
            <EmailPreview
              senderEmail={analysisResult.senderEmail}
              senderName={analysisResult.senderName}
              subject={analysisResult.subject}
              body={analysisResult.body}
            />

            {/* Forensic Indicators Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-cyan-400" />
                  Detected Forensic Threat Indicators ({analysisResult.indicators.length})
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  Evaluated across 8 forensic analyzers
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysisResult.indicators.map((indicator, idx) => (
                  <IndicatorCard key={idx} indicator={indicator} index={idx} />
                ))}
              </div>
            </div>

            {/* URL Forensics & IOCs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 space-y-4">
                <UrlAnalysisCard urls={analysisResult.urls} />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <IOCList iocs={analysisResult.iocs} />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Incident Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        report={activeReport}
      />
    </Layout>
  );
};
