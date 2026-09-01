import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { ReportModal } from '../components/reports/ReportModal';
import { VerdictBadge } from '../components/analysis/VerdictBadge';
import { LoadingSkeleton, EmptyState } from '../components/common/LoadingSkeleton';
import { analysisService } from '../services/analysisService';
import { reportService } from '../services/reportService';
import { useToast } from '../context/ToastContext';
import { AnalysisResponse } from '../types/analysis';
import { ReportDto } from '../types/report';
import { formatDate } from '../utils/formatters';
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
  Trash2, 
  ShieldAlert, 
  Calendar,
  Filter
} from 'lucide-react';

export const Reports: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [verdictFilter, setVerdictFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<ReportDto | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const { success, error } = useToast();

  const fetchAnalyses = async () => {
    try {
      setLoading(true);
      const res = await analysisService.getAllAnalyses(0, 50, verdictFilter, searchQuery);
      setAnalyses(res.content || []);
    } catch (err: any) {
      console.error('Failed to load reports archive', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyses();
  }, [verdictFilter, searchQuery]);

  const handleViewReport = async (analysisId: string) => {
    try {
      const rep = await reportService.generateReport(analysisId);
      setSelectedReport(rep);
      setIsModalOpen(true);
    } catch (err: any) {
      error(err.message || 'Failed to open report');
    }
  };

  const handleDirectDownload = async (analysisId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      setDownloadingId(analysisId);
      const rep = await reportService.generateReport(analysisId);
      const blob = await reportService.downloadPdf(rep.reportId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ZeroSpam-Report-${rep.reportId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      success('PDF report downloaded successfully');
    } catch (err: any) {
      error(err.message || 'Download failed');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Delete this investigation record?')) return;
    try {
      await analysisService.deleteAnalysis(id);
      success('Record deleted');
      fetchAnalyses();
    } catch (err: any) {
      error(err.message || 'Failed to delete record');
    }
  };

  return (
    <Layout title="SOC Incident Reports & Forensics Dossiers" subtitle="Search historical security investigations, review evidence dossiers, and export PDF compliance reports.">
      <div className="space-y-6">
        {/* Filters */}
        <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {['ALL', 'PHISHING', 'HIGH_RISK', 'SUSPICIOUS', 'SAFE'].map((v) => (
              <button
                key={v}
                onClick={() => setVerdictFilter(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  verdictFilter === v
                    ? 'bg-cyan-600 text-white shadow-cyber-sm'
                    : 'text-slate-400 hover:text-white hover:bg-[#132744]'
                }`}
              >
                {v.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sender, subject, UUID..."
              className="cyber-input pl-9 text-xs"
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <LoadingSkeleton rows={6} />
        ) : analyses.length === 0 ? (
          <EmptyState
            title="No Investigation Reports Found"
            description="No analysis dossiers match your filter criteria."
            icon={<FileText className="w-8 h-8" />}
          />
        ) : (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#081220] text-slate-400 font-mono text-[11px] uppercase tracking-wider border-b border-[#1E3A5F]">
                  <tr>
                    <th className="py-3 px-4">Dossier ID</th>
                    <th className="py-3 px-4">Sender & Subject</th>
                    <th className="py-3 px-4">Verdict & Score</th>
                    <th className="py-3 px-4">Indicators</th>
                    <th className="py-3 px-4">IOC Count</th>
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E3A5F]/50 font-sans">
                  {analyses.map((a) => (
                    <tr
                      key={a.analysisId}
                      onClick={() => handleViewReport(a.analysisId)}
                      className="hover:bg-[#132744]/40 transition-colors cursor-pointer group"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-cyan-300">
                        {a.analysisId.substring(0, 8)}...
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-mono text-slate-200 truncate">{a.senderEmail}</div>
                        <div className="text-[11px] text-slate-400 truncate">{a.subject || '(No Subject)'}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <VerdictBadge verdict={a.verdict} size="sm" />
                          <span className="font-mono font-bold text-slate-300">{a.riskScore}/100</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300">
                        {a.indicators?.length || 0} indicators
                      </td>
                      <td className="py-3 px-4 font-mono text-cyan-400">
                        {a.iocs?.length || 0} IOCs
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400">
                        {formatDate(a.createdAt)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleViewReport(a.analysisId); }}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-cyan-600 hover:text-white text-slate-400 transition-colors"
                            title="View Forensic Report"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDirectDownload(a.analysisId, e)}
                            disabled={downloadingId === a.analysisId}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-blue-600 hover:text-white text-slate-400 transition-colors"
                            title="Download PDF"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(a.analysisId, e)}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-red-600 hover:text-white text-slate-400 transition-colors"
                            title="Delete Dossier"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        report={selectedReport}
      />
    </Layout>
  );
};
