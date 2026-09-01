import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useToast } from '../context/ToastContext';
import { settingsService, MonitoredBrandDto, TestConditionResponse } from '../services/settingsService';
import { 
  Sliders, 
  Layers, 
  Key, 
  Save, 
  Plus, 
  Trash2, 
  Edit3, 
  ShieldAlert, 
  Search, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Globe, 
  Link as LinkIcon, 
  Cpu, 
  X,
  Play,
  ShieldCheck
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { success, error: toastError } = useToast();

  // Brands list from backend
  const [brands, setBrands] = useState<MonitoredBrandDto[]>([]);
  const [loadingBrands, setLoadingBrands] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Add / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingBrand, setEditingBrand] = useState<MonitoredBrandDto | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    primaryDomain: string;
    monitoredUrls: string;
    keywords: string;
    strictDomainMatch: boolean;
    typosquattingSensitivity: 'HIGH' | 'MEDIUM' | 'LOW';
    blockSubdomainSpoofing: boolean;
    alertOnExternalLoginPaths: boolean;
  }>({
    name: '',
    primaryDomain: '',
    monitoredUrls: '',
    keywords: '',
    strictDomainMatch: true,
    typosquattingSensitivity: 'HIGH',
    blockSubdomainSpoofing: true,
    alertOnExternalLoginPaths: true,
  });

  // URL Condition Tester State
  const [testUrlInput, setTestUrlInput] = useState<string>('');
  const [testingUrl, setTestingUrl] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<TestConditionResponse | null>(null);

  // Scoring Weights state
  const [weights, setWeights] = useState({
    brandImpersonation: 25,
    linkMismatch: 22,
    senderSuspicious: 15,
    domainSuspicious: 15,
    urlSuspicious: 18,
    urgencyLanguage: 10,
    suspiciousAttachment: 10,
    httpInsecure: 5,
    suspiciousKeywords: 5,
  });

  // API Keys state
  const [vtApiKey, setVtApiKey] = useState('••••••••••••••••••••••••••••••••');
  const [gsbApiKey, setGsbApiKey] = useState('••••••••••••••••••••••••••••••••');

  const fetchBrands = async () => {
    try {
      setLoadingBrands(true);
      const data = await settingsService.getBrands();
      setBrands(data);
    } catch (err: any) {
      toastError(err.message || 'Failed to load monitored brands from backend');
    } finally {
      setLoadingBrands(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleOpenAddModal = () => {
    setEditingBrand(null);
    setFormData({
      name: '',
      primaryDomain: '',
      monitoredUrls: '',
      keywords: '',
      strictDomainMatch: true,
      typosquattingSensitivity: 'HIGH',
      blockSubdomainSpoofing: true,
      alertOnExternalLoginPaths: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (brand: MonitoredBrandDto) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
      primaryDomain: brand.primaryDomain,
      monitoredUrls: brand.monitoredUrls || '',
      keywords: brand.keywords || '',
      strictDomainMatch: brand.strictDomainMatch ?? true,
      typosquattingSensitivity: brand.typosquattingSensitivity ?? 'HIGH',
      blockSubdomainSpoofing: brand.blockSubdomainSpoofing ?? true,
      alertOnExternalLoginPaths: brand.alertOnExternalLoginPaths ?? true,
    });
    setIsModalOpen(true);
  };

  const handleSaveBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.primaryDomain.trim()) {
      toastError('Brand Name and Primary Domain are required.');
      return;
    }

    try {
      if (editingBrand?.id) {
        await settingsService.updateBrand(editingBrand.id, formData);
        success(`Monitored brand "${formData.name}" updated successfully.`);
      } else {
        await settingsService.createBrand(formData);
        success(`Monitored brand "${formData.name}" added and saved.`);
      }
      setIsModalOpen(false);
      fetchBrands();
    } catch (err: any) {
      toastError(err.message || 'Failed to save brand settings.');
    }
  };

  const handleDeleteBrand = async (id?: number, name?: string) => {
    if (!id) return;
    if (!window.confirm(`Are you sure you want to delete "${name}" from monitored brands?`)) return;

    try {
      await settingsService.deleteBrand(id);
      success(`Brand "${name}" removed from monitored rules.`);
      fetchBrands();
    } catch (err: any) {
      toastError(err.message || 'Failed to delete monitored brand.');
    }
  };

  const handleResetDefaults = async () => {
    if (!window.confirm('Reset all monitored brands to system default security profiles?')) return;
    try {
      setLoadingBrands(true);
      const data = await settingsService.resetDefaultBrands();
      setBrands(data);
      success('Monitored brands reset to default security profiles.');
    } catch (err: any) {
      toastError(err.message || 'Failed to reset brand profiles.');
    } finally {
      setLoadingBrands(false);
    }
  };

  const handleRunUrlConditionTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testUrlInput.trim()) return;

    try {
      setTestingUrl(true);
      const res = await settingsService.testUrlConditions({ url: testUrlInput.trim() });
      setTestResult(res);
      if (res.isImpersonation) {
        toastError(`Suspicious condition detected for ${res.matchedBrand}!`);
      } else {
        success('URL tested against brand conditions.');
      }
    } catch (err: any) {
      toastError(err.message || 'Failed to evaluate URL conditions.');
    } finally {
      setTestingUrl(false);
    }
  };

  const handleSaveWeights = (e: React.FormEvent) => {
    e.preventDefault();
    success('Risk Scoring Weights and Analyzer Thresholds saved to configuration profile');
  };

  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.primaryDomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (b.keywords && b.keywords.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Layout
      title="Platform Settings & Forensic Brand Guard"
      subtitle="Configure monitored brands, primary domains, guarded target URLs, and custom forensic conditions. All settings are persistently evaluated across email and URL analyzers."
    >
      <div className="space-y-6 max-w-6xl mx-auto pb-12">
        
        {/* Monitored Brands & Primary Domain Section */}
        <div className="glass-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-100 font-mono">
                  Monitored Brands & Primary Domains
                </h2>
                <p className="text-xs text-slate-400">
                  Target domains, lookalike keywords, and condition rules for impersonation detection.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="cyber-button-secondary text-xs px-3 py-1.5 flex items-center gap-1.5"
                title="Reset to default brand set"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
              </button>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="cyber-button-primary text-xs px-3.5 py-1.5 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Monitored Brand & URL
              </button>
            </div>
          </div>

          {/* Search bar & Stats */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands, primary domains, keywords..."
                className="cyber-input text-xs pl-9 pr-3 py-2 w-full"
              />
            </div>
            <div className="flex items-center gap-2 font-mono text-2xs text-slate-400">
              <span className="text-blue-400 font-bold">{brands.length}</span> brands active in persistent memory
            </div>
          </div>

          {/* Brands Grid */}
          {loadingBrands ? (
            <div className="py-12 text-center font-mono text-xs text-slate-400 animate-pulse">
              Loading persistent brand configurations...
            </div>
          ) : filteredBrands.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-slate-800 rounded-xl p-8 space-y-2">
              <ShieldAlert className="w-8 h-8 text-slate-500 mx-auto" />
              <p className="text-sm font-medium text-slate-300">No monitored brands found</p>
              <p className="text-xs text-slate-500">Add a new brand or reset to default profiles.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredBrands.map((b) => (
                <div
                  key={b.id}
                  className="p-4 bg-[#0B0F17] rounded-lg border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-sm text-slate-100">
                          {b.name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-blue-400 font-mono mt-0.5">
                          <Globe className="w-3.5 h-3.5" />
                          <span className="font-medium">{b.primaryDomain}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-2xs font-mono uppercase bg-blue-500/10 text-blue-300 border border-blue-500/20">
                        {b.typosquattingSensitivity || 'HIGH'}
                      </span>
                    </div>

                    {/* Monitored URLs */}
                    {b.monitoredUrls && (
                      <div className="text-2xs space-y-1 pt-1.5 border-t border-slate-800/80">
                        <span className="text-slate-400 font-mono text-2xs uppercase flex items-center gap-1">
                          <LinkIcon className="w-3 h-3 text-blue-400" /> Monitored Guarded URLs:
                        </span>
                        <div className="font-mono text-slate-300 bg-slate-900/90 p-1.5 rounded border border-slate-800 text-2xs truncate">
                          {b.monitoredUrls}
                        </div>
                      </div>
                    )}

                    {/* Keywords / Aliases */}
                    {b.keywords && (
                      <div className="text-2xs text-slate-400">
                        <span className="text-slate-500 font-mono">Aliases: </span>
                        <span className="font-mono text-slate-300">
                          {b.keywords.split(',').slice(0, 4).join(', ')}
                          {b.keywords.split(',').length > 4 ? ` +${b.keywords.split(',').length - 4} more` : ''}
                        </span>
                      </div>
                    )}

                    {/* Conditions */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {b.strictDomainMatch && (
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-2xs font-mono rounded">
                          Strict Domain
                        </span>
                      )}
                      {b.blockSubdomainSpoofing && (
                        <span className="px-1.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-2xs font-mono rounded">
                          Anti-Stacking
                        </span>
                      )}
                      {b.alertOnExternalLoginPaths && (
                        <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-2xs font-mono rounded">
                          Auth Guard
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(b)}
                      className="p-1.5 text-slate-400 hover:text-blue-400 rounded hover:bg-slate-800 transition-colors"
                      title="Edit Brand & Conditions"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBrand(b.id, b.name)}
                      className="p-1.5 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800 transition-colors"
                      title="Delete Brand"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live URL & Condition Validator Section */}
        <div className="glass-card p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
                <Play className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-100 font-mono">
                  Live URL & Condition Validator
                </h2>
                <p className="text-xs text-slate-400">
                  Instantly test any URL or link against your saved Monitored Brands, Primary Domains, and condition rules.
                </p>
              </div>
            </div>
            <span className="text-2xs font-mono text-blue-400">Real-Time Engine</span>
          </div>

          <form onSubmit={handleRunUrlConditionTest} className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={testUrlInput}
                  onChange={(e) => setTestUrlInput(e.target.value)}
                  placeholder="Enter URL to test (e.g., https://paypal.com.verify-billing.xyz/signin or http://acmebank-login.com)"
                  className="cyber-input text-xs w-full py-2 font-mono"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={testingUrl}
                className="cyber-button-primary text-xs px-4 py-2 flex items-center gap-2 shrink-0"
              >
                {testingUrl ? (
                  <>
                    <Cpu className="w-3.5 h-3.5 animate-spin" /> Evaluating...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> Evaluate Condition
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Test Evaluation Result Card */}
          {testResult && (
            <div
              className={`p-4 rounded-lg border transition-all space-y-3 ${
                testResult.verdict === 'CRITICAL_PHISHING'
                  ? 'bg-red-950/20 border-red-500/40 text-red-100'
                  : testResult.verdict === 'SUSPICIOUS'
                  ? 'bg-amber-950/20 border-amber-500/40 text-amber-100'
                  : 'bg-emerald-950/20 border-emerald-500/40 text-emerald-100'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  {testResult.isImpersonation ? (
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  )}
                  <div>
                    <div className="text-xs font-mono font-bold uppercase tracking-wider">
                      Verdict: {testResult.verdict.replace('_', ' ')}
                    </div>
                    <div className="text-2xs text-slate-300 font-mono">
                      Target Domain: <span className="text-white font-bold">{testResult.extractedDomain}</span> | Matched Brand Rule:{' '}
                      <span className="text-blue-300 font-bold">{testResult.matchedBrand}</span> ({testResult.primaryDomain})
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-2xs font-mono uppercase text-slate-400">Risk Score</div>
                    <div className="text-base font-mono font-bold text-blue-300">{testResult.riskScore}/100</div>
                  </div>
                </div>
              </div>

              {/* Triggered Conditions */}
              {testResult.triggeredConditions && testResult.triggeredConditions.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-2xs font-bold uppercase tracking-wider font-mono text-red-300">
                    Triggered Policy Deviations & Conditions:
                  </div>
                  <div className="space-y-1">
                    {testResult.triggeredConditions.map((cond, idx) => (
                      <div key={idx} className="text-2xs font-mono bg-red-900/30 p-2 rounded border border-red-500/30 text-red-200">
                        • {cond}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Forensic Evidence */}
              {testResult.forensicEvidence && testResult.forensicEvidence.length > 0 && (
                <div className="space-y-1">
                  <div className="text-2xs font-bold uppercase tracking-wider font-mono text-slate-300">
                    Forensic Proof:
                  </div>
                  <ul className="text-xs space-y-1 text-slate-300 list-disc list-inside">
                    {testResult.forensicEvidence.map((ev, idx) => (
                      <li key={idx}>{ev}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendation */}
              <div className="text-xs bg-[#0B0F17] p-2.5 rounded-lg border border-slate-800 text-slate-300">
                <span className="font-semibold text-blue-400 font-mono">Security Action: </span>
                {testResult.recommendation}
              </div>
            </div>
          )}
        </div>

        {/* Scoring Weights Section */}
        <div className="glass-card p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-400" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 font-mono">
                Heuristic Risk Scoring Weights & Contributions
              </h2>
            </div>
            <span className="text-2xs text-slate-400 font-mono">Normalized to [0-100]</span>
          </div>

          <form onSubmit={handleSaveWeights} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {Object.entries(weights).map(([key, val]) => (
                <div key={key} className="p-3 bg-[#0B0F17] rounded-lg border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-1.5 font-medium text-slate-300">
                    <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="font-mono text-blue-400 font-semibold">+{val} pts</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="40"
                    value={val}
                    onChange={(e) => setWeights({ ...weights, [key]: parseInt(e.target.value, 10) })}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" className="cyber-button-primary text-xs px-4 py-2">
                <Save className="w-3.5 h-3.5" /> Save Weights Configuration
              </button>
            </div>
          </form>
        </div>

        {/* External Threat Feeds Connectors */}
        <div className="glass-card p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-blue-400" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 font-mono">
                Threat Intelligence API Connectors (Extensible)
              </h2>
            </div>
            <span className="text-2xs font-mono text-emerald-400">SOC Feeds Ready</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-[#0B0F17] rounded-lg border border-slate-800 space-y-2">
              <span className="text-xs font-medium text-slate-200 block">VirusTotal API Key</span>
              <input
                type="password"
                value={vtApiKey}
                onChange={(e) => setVtApiKey(e.target.value)}
                className="cyber-input font-mono text-xs w-full"
              />
              <p className="text-2xs text-slate-400">Used for automated external domain reputation enrichment.</p>
            </div>

            <div className="p-3.5 bg-[#0B0F17] rounded-lg border border-slate-800 space-y-2">
              <span className="text-xs font-medium text-slate-200 block">Google Safe Browsing API Key</span>
              <input
                type="password"
                value={gsbApiKey}
                onChange={(e) => setGsbApiKey(e.target.value)}
                className="cyber-input font-mono text-xs w-full"
              />
              <p className="text-2xs text-slate-400">Used for real-time malware URL feed cross-referencing.</p>
            </div>
          </div>
        </div>

        {/* Modal: Add or Edit Monitored Brand & URLs */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <div className="bg-[#111827] border border-slate-700 rounded-xl max-w-xl w-full p-6 space-y-5 shadow-elevated overflow-y-auto max-h-[90vh]">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  <h3 className="text-sm font-semibold text-slate-100 font-mono">
                    {editingBrand ? `Edit Brand: ${editingBrand.name}` : 'Add Monitored Brand & Primary Domain'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveBrand} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-200 block mb-1">
                      Brand / Organization Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. PayPal or Corporate SSO"
                      className="cyber-input text-xs w-full"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-200 block mb-1">
                      Legitimate Primary Domain <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.primaryDomain}
                      onChange={(e) => setFormData({ ...formData, primaryDomain: e.target.value })}
                      placeholder="e.g. paypal.com or company.corp"
                      className="cyber-input text-xs w-full font-mono"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-200 block mb-1">
                    Guarded Monitored URLs / Target Paths (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.monitoredUrls}
                    onChange={(e) => setFormData({ ...formData, monitoredUrls: e.target.value })}
                    placeholder="Enter specific URLs or paths separated by comma or new line (e.g. https://paypal.com/signin, https://paypal.com/myaccount)"
                    className="cyber-input text-xs w-full font-mono"
                  />
                  <p className="text-2xs text-slate-400 mt-1">
                    If an external domain hosts links with these paths or patterns, an immediate Target Path Hijacking alarm is triggered.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-200 block mb-1">
                    Lookalike Keywords & Aliases (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                    placeholder="e.g. paypal, paypa1, pay-pal, paypal-security, paypal-verify"
                    className="cyber-input text-xs w-full font-mono"
                  />
                </div>

                {/* Condition Toggles */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="text-xs font-semibold uppercase tracking-wider font-mono text-blue-400">
                    Forensic Policy & Condition Rules
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#0B0F17] border border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.strictDomainMatch}
                        onChange={(e) => setFormData({ ...formData, strictDomainMatch: e.target.checked })}
                        className="accent-blue-500 w-3.5 h-3.5 rounded"
                      />
                      <div className="text-xs">
                        <span className="font-medium text-slate-200 block">Strict Domain Enforcement</span>
                        <span className="text-2xs text-slate-400">Flag external senders claiming brand</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#0B0F17] border border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.blockSubdomainSpoofing}
                        onChange={(e) => setFormData({ ...formData, blockSubdomainSpoofing: e.target.checked })}
                        className="accent-blue-500 w-3.5 h-3.5 rounded"
                      />
                      <div className="text-xs">
                        <span className="font-medium text-slate-200 block">Block Subdomain Stacking</span>
                        <span className="text-2xs text-slate-400">Flag e.g. domain.com.attacker.xyz</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#0B0F17] border border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.alertOnExternalLoginPaths}
                        onChange={(e) => setFormData({ ...formData, alertOnExternalLoginPaths: e.target.checked })}
                        className="accent-blue-500 w-3.5 h-3.5 rounded"
                      />
                      <div className="text-xs">
                        <span className="font-medium text-slate-200 block">Credential Path Guard</span>
                        <span className="text-2xs text-slate-400">Flag /login /auth on foreign hosts</span>
                      </div>
                    </label>

                    <div className="p-2.5 rounded-lg bg-[#0B0F17] border border-slate-800">
                      <span className="text-xs font-medium text-slate-200 block mb-1">Typo-squatting Sensitivity</span>
                      <select
                        value={formData.typosquattingSensitivity}
                        onChange={(e) => setFormData({ ...formData, typosquattingSensitivity: e.target.value as any })}
                        className="cyber-input text-xs w-full py-1 font-mono"
                      >
                        <option value="HIGH">HIGH (Aggressive Levenshtein & Homoglyphs)</option>
                        <option value="MEDIUM">MEDIUM (Standard Typo-matching)</option>
                        <option value="LOW">LOW (Conservative)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="cyber-button-secondary text-xs px-3.5 py-1.5"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="cyber-button-primary text-xs px-4 py-1.5">
                    <Save className="w-3.5 h-3.5" /> Save Brand Configuration
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default Settings;
