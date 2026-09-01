import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StatCard } from '../components/common/StatCard';
import { RiskGauge } from '../components/analysis/RiskGauge';
import { SampleLoader } from '../components/analysis/SampleLoader';
import { ScanningRadar } from '../components/analysis/ScanningRadar';
import { ScoreBreakdown } from '../components/analysis/ScoreBreakdown';
import { EmailPreview } from '../components/analysis/EmailPreview';
import { IOCList } from '../components/analysis/IOCList';
import { NeuralIntentMatrix } from '../components/analysis/NeuralIntentMatrix';
import { CoercionRadarChart } from '../components/analysis/CoercionRadarChart';
import { FeatureImportanceBars } from '../components/analysis/FeatureImportanceBars';
import { ReportModal } from '../components/reports/ReportModal';
import { statsService } from '../services/statsService';
import { analysisService } from '../services/analysisService';
import { reportService } from '../services/reportService';
import { useToast } from '../context/ToastContext';
import { DashboardStatsDto } from '../types/stats';
import { AnalysisResponse, EmailAnalysisRequest } from '../types/analysis';
import { ReportDto } from '../types/report';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Activity, 
  MailSearch, 
  FileText, 
  Send, 
  Trash2, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { NavLink } from 'react-router-dom';

const BRAND_COLORS = ['#06B6D4', '#38BDF8', '#818CF8', '#A855F7', '#EC4899'];

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStatsDto | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResponse | null>(null);
  const [activeReport, setActiveReport] = useState<ReportDto | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);

  // Form State
  const [senderEmail, setSenderEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const { success, error, warning } = useToast();

  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const data = await statsService.getDashboardStats();
      setStats(data);
    } catch (err: any) {
      console.error('Failed to load dashboard stats', err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSelectSample = (sample: EmailAnalysisRequest) => {
    setSenderEmail(sample.senderEmail);
    setSenderName(sample.senderName || '');
    setSubject(sample.subject || '');
    setBody(sample.body);
    success('Sample scenario loaded into analysis workspace');
  };

  const handleClear = () => {
    setSenderEmail('');
    setSenderName('');
    setSubject('');
    setBody('');
    setCurrentAnalysis(null);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail.trim()) {
      warning('Please enter a sender email address');
      return;
    }
    if (!body.trim()) {
      warning('Please enter email body content');
      return;
    }

    try {
      setAnalyzing(true);
      setCurrentAnalysis(null);

      // Perform analysis call
      const res = await analysisService.analyzeEmail({
        senderEmail: senderEmail.trim(),
        senderName: senderName.trim() || undefined,
        subject: subject.trim() || undefined,
        body: body.trim(),
      });

      // Brief delay for high-tech radar animation UX
      setTimeout(() => {
        setCurrentAnalysis(res);
        setAnalyzing(false);
        fetchStats();
        success(`Analysis completed. Verdict: ${res.verdict} (Risk: ${res.riskScore}/100)`);
      }, 1000);
    } catch (err: any) {
      setAnalyzing(false);
      error(err.message || 'Analysis failed. Please check your backend connection.');
    }
  };

  const handleGenerateReport = async () => {
    if (!currentAnalysis) return;
    try {
      setGeneratingReport(true);
      const rep = await reportService.generateReport(currentAnalysis.analysisId);
      setActiveReport(rep);
      setIsReportModalOpen(true);
      success('SOC Incident Report generated');
    } catch (err: any) {
      error(err.message || 'Failed to generate incident report');
    } finally {
      setGeneratingReport(false);
    }
  };

  return (
    <Layout title="SOC Threat Intelligence Dashboard" subtitle="Analyze suspicious emails, detect brand impersonation, and triage live phishing attacks.">
      <div className="space-y-6">
        {/* Top SOC Statistics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Analyzed"
            value={stats?.totalAnalyzed ?? 0}
            subtitle="Analyzed email submissions"
            icon={MailSearch}
            color="cyan"
            index={0}
          />
          <StatCard
            title="Phishing Caught"
            value={stats?.phishingDetected ?? 0}
            subtitle="Critical severity threats"
            icon={ShieldAlert}
            color="red"
            trend="+12% this week"
            index={1}
          />
          <StatCard
            title="High Risk Lures"
            value={stats?.highRiskDetected ?? 0}
            subtitle="Anomalies requiring triage"
            icon={AlertTriangle}
            color="orange"
            index={2}
          />
          <StatCard
            title="Average Risk Score"
            value={`${stats?.averageRiskScore ?? 0}/100`}
            subtitle="Threat index severity"
            icon={Activity}
            color="purple"
            index={3}
          />
        </div>

        {/* Quick Load Scenario Bar */}
        <SampleLoader onSelectSample={handleSelectSample} />

        {/* Main Analysis Grid: Form (Left) & Risk Gauge / Result (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Email Input Form */}
          <div className="lg:col-span-7 space-y-4">
            <div className="glass-card p-5">
              <div className="flex items-center justify-between border-b border-[#1E3A5F] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <MailSearch className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
                    Analyze Suspicious Email
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="cyber-button-secondary text-xs px-2.5 py-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                </div>
              </div>

              <form onSubmit={handleAnalyze} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Sender Email <span className="text-red-400">*</span>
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
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Your account will be suspended!"
                    className="cyber-input text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Body Content & URLs <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={6}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Paste the email message body and target links here (e.g. http://paypa1-login.com/verify)..."
                    className="cyber-input text-xs font-mono selection:bg-cyan-500/40"
                    required
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <NavLink
                    to="/analyze-email"
                    className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    Open Full Forensics Studio <ArrowRight className="w-3.5 h-3.5" />
                  </NavLink>

                  <button
                    type="submit"
                    disabled={analyzing}
                    className="cyber-button-primary text-xs px-6 py-2.5"
                  >
                    <Send className="w-4 h-4" />
                    {analyzing ? 'Executing Forensic Scan...' : 'Analyze Now'}
                  </button>
                </div>
              </form>
            </div>

            {/* If Analysis is present, show Email Preview with real-time highlighted keywords */}
            {currentAnalysis && (
              <EmailPreview
                senderEmail={currentAnalysis.senderEmail}
                senderName={currentAnalysis.senderName}
                subject={currentAnalysis.subject}
                body={currentAnalysis.body}
              />
            )}
          </div>

          {/* Right Column: Dynamic Risk Gauge & Live Forensic Findings */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-card p-6 flex flex-col items-center justify-center min-h-[380px]">
              {analyzing ? (
                <ScanningRadar />
              ) : currentAnalysis ? (
                <div className="w-full space-y-6">
                  {/* Circular Risk Gauge with live countup */}
                  <RiskGauge
                    score={currentAnalysis.riskScore}
                    verdict={currentAnalysis.verdict}
                    size={220}
                  />

                  {/* Brand Similarity Chip if detected */}
                  {currentAnalysis.brandSimilarity && (
                    <div className="p-3 rounded-lg bg-purple-950/40 border border-purple-800/60 flex items-start gap-2.5 text-xs">
                      <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="flex items-center gap-2 font-bold text-purple-200">
                          <span>Impersonates {currentAnalysis.brandSimilarity.brand}</span>
                          <span className="font-mono text-[10px] bg-purple-900/80 px-1.5 py-0.2 rounded border border-purple-600">
                            {currentAnalysis.brandSimilarity.similarity}% Match
                          </span>
                        </div>
                        <p className="text-[11px] text-purple-300/80 mt-0.5">
                          {currentAnalysis.brandSimilarity.reason}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Score Breakdown List */}
                  <ScoreBreakdown
                    breakdowns={currentAnalysis.scoreBreakdown}
                    totalScore={currentAnalysis.riskScore}
                  />

                  {/* Action Recommendation Banner */}
                  <div className="p-3.5 rounded-lg bg-[#050B14] border border-cyan-500/30 text-xs text-slate-300 leading-relaxed font-sans">
                    <span className="font-bold text-cyan-400 block mb-1">
                      SOC Recommendation
                    </span>
                    {currentAnalysis.recommendation}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleGenerateReport}
                      disabled={generatingReport}
                      className="cyber-button-primary w-full text-xs py-2.5"
                    >
                      <FileText className="w-4 h-4" />
                      {generatingReport ? 'Building Report...' : 'Generate Incident Report'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 space-y-3">
                  <div className="w-20 h-20 rounded-full bg-[#050B14] border border-[#1E3A5F] flex items-center justify-center mx-auto text-cyan-400/60">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h3 className="text-base font-bold text-slate-200">Awaiting Submission</h3>
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                    Submit an email or click one of the quick scenario buttons above to run heuristic detection.
                  </p>
                </div>
              )}
            </div>

            {/* Machine Learning & NLP Threat Intelligence */}
            {currentAnalysis && currentAnalysis.mlAnalysis && (
              <>
                <NeuralIntentMatrix mlAnalysis={currentAnalysis.mlAnalysis} />
                <CoercionRadarChart coercionVector={currentAnalysis.mlAnalysis.coercionVector} />
                <FeatureImportanceBars features={currentAnalysis.mlAnalysis.featureImportance} />
              </>
            )}

            {/* Extracted IOCs Card if current analysis has IOCs */}
            {currentAnalysis && currentAnalysis.iocs.length > 0 && (
              <IOCList iocs={currentAnalysis.iocs} />
            )}
          </div>
        </div>

        {/* Threat Telemetry & Analytics Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#1E3A5F]">
          {/* 7-Day Trend Chart */}
          <div className="lg:col-span-8 glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono">
                  Phishing Detections Over Time
                </h3>
                <p className="text-[11px] text-slate-400">7-Day SOC Analysis Volume & Caught Attacks</p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-[#050B14] px-2.5 py-1 rounded border border-[#1E3A5F]">
                Live Feed
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats?.activityTrend || []}>
                  <defs>
                    <linearGradient id="phishGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0C182B',
                      borderColor: '#1E3A5F',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="count" name="Total Submissions" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#totalGrad)" />
                  <Area type="monotone" dataKey="phishingCount" name="Phishing Detected" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#phishGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Targeted Brands Chart */}
          <div className="lg:col-span-4 glass-card p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono mb-1">
                Top Impersonated Brands
              </h3>
              <p className="text-[11px] text-slate-400 mb-4">Target frequency distribution</p>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.topTargetedBrands || []}
                      dataKey="detections"
                      nameKey="brand"
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={4}
                    >
                      {stats?.topTargetedBrands.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={BRAND_COLORS[index % BRAND_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0C182B',
                        borderColor: '#1E3A5F',
                        borderRadius: '8px',
                        fontSize: '11px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#1E3A5F] text-xs">
              {stats?.topTargetedBrands.slice(0, 3).map((b, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: BRAND_COLORS[idx] }} />
                    <span className="text-slate-300 font-medium">{b.brand}</span>
                  </div>
                  <span className="font-mono text-cyan-300 font-bold">{b.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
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

export default Dashboard;
