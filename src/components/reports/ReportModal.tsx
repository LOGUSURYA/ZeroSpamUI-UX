import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { ReportDto } from '../../types/report';
import { VerdictBadge } from '../analysis/VerdictBadge';
import { reportService } from '../../services/reportService';
import { useToast } from '../../context/ToastContext';
import { formatDate } from '../../utils/formatters';
import { 
  FileText, 
  Download, 
  Copy, 
  Share2, 
  ShieldCheck, 
  AlertTriangle, 
  ShieldAlert, 
  Check, 
  Printer 
} from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: ReportDto | null;
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, report }) => {
  const [downloading, setDownloading] = useState(false);
  const { success, error } = useToast();

  if (!report) return null;

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const blob = await reportService.downloadPdf(report.reportId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ZeroSpam-Incident-${report.reportId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      success('PDF Incident Report downloaded successfully');
    } catch (err: any) {
      error(err.message || 'Failed to download PDF report');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyMarkdown = () => {
    const md = `# ZEROSPAM SOC INCIDENT REPORT
Incident ID: ${report.reportId}
Date: ${formatDate(report.createdAt)}
Verdict: ${report.verdict} (Risk Score: ${report.riskScore}/100)
Status: ${report.status}

## 1. TARGET SUMMARY
- Sender: ${report.senderEmail}
- Subject: ${report.subject || 'N/A'}
- Executive Summary: ${report.summary}

## 2. DETECTED FORENSIC INDICATORS (${report.indicators?.length || 0})
${report.indicators?.map(i => `- [${i.severity}] **${i.indicatorName}**: ${i.evidence || i.description}`).join('\n') || 'None'}

## 3. INDICATORS OF COMPROMISE (IOCs)
${report.iocs?.map(ioc => `- [${ioc.iocType}] \`${ioc.iocValue}\` (${ioc.description})`).join('\n') || 'None'}

## 4. RECOMMENDED SOC ACTIONS
${report.recommendedAction}
`;
    navigator.clipboard.writeText(md);
    success('Incident Report copied as Markdown');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="SOC Incident Investigation Report" maxWidth="4xl">
      <div className="space-y-6">
        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#081220] rounded-xl border border-[#1E3A5F]">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-slate-200">
              REF: {report.reportId}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="cyber-button-secondary text-xs px-3 py-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Markdown
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="cyber-button-primary text-xs px-3 py-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              {downloading ? 'Exporting PDF...' : 'Download PDF Report'}
            </button>
          </div>
        </div>

        {/* Report Preview Document */}
        <div className="p-6 bg-[#050B14] rounded-xl border border-[#1E3A5F] space-y-6 font-sans">
          {/* Header Banner */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E3A5F] pb-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono font-black text-lg tracking-wider">
                <ShieldAlert className="w-5 h-5" /> ZEROSPAM SOC REPORT
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Automated Incident Analysis & Forensic Dossier
              </p>
            </div>

            <div className="flex flex-col items-end gap-1">
              <VerdictBadge verdict={report.verdict} size="lg" />
              <span className="text-xs font-mono font-bold text-slate-300">
                Risk Score: <span className="text-cyan-400">{report.riskScore}/100</span>
              </span>
            </div>
          </div>

          {/* Incident Meta Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 p-3.5 bg-[#0C182B] rounded-lg border border-[#1E3A5F] text-xs">
            <div>
              <span className="text-slate-400 block font-semibold text-[10px] uppercase">Incident ID</span>
              <span className="font-mono text-slate-200 select-all">{report.reportId}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold text-[10px] uppercase">Analyzed Date</span>
              <span className="font-mono text-slate-200">{formatDate(report.createdAt)}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold text-[10px] uppercase">Current Triage Status</span>
              <span className="font-mono font-bold text-cyan-300 uppercase">{report.status}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-slate-400 block font-semibold text-[10px] uppercase">Sender Address</span>
              <span className="font-mono text-slate-200 select-all">{report.senderEmail}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold text-[10px] uppercase">Subject</span>
              <span className="text-slate-200 truncate">{report.subject || 'N/A'}</span>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              1. Executive Threat Summary
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-[#0C182B]/60 p-3.5 rounded-lg border border-[#1E3A5F]/60">
              {report.summary}
            </p>
          </div>

          {/* Forensic Indicators */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              2. Detected Threat Indicators ({report.indicators?.length || 0})
            </h4>
            <div className="space-y-2">
              {report.indicators?.map((ind, idx) => (
                <div key={idx} className="p-3 bg-[#0C182B] rounded-lg border border-[#1E3A5F] flex items-start justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-100">{ind.indicatorName}</span>
                      <span className="font-mono text-[10px] text-red-400 bg-red-950/60 px-1.5 py-0.2 rounded border border-red-800/40 font-bold">
                        {ind.severity}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-300">{ind.evidence || ind.description}</p>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 shrink-0">+{ind.score} pts</span>
                </div>
              ))}
            </div>
          </div>

          {/* IOCs */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              3. Indicators of Compromise (IOCs)
            </h4>
            <div className="divide-y divide-[#1E3A5F]/60 border border-[#1E3A5F] rounded-lg overflow-hidden bg-[#0C182B] text-xs font-mono">
              {report.iocs?.map((ioc, idx) => (
                <div key={idx} className="p-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800/60">
                      {ioc.iocType}
                    </span>
                    <span className="text-slate-200 break-all select-all">{ioc.iocValue}</span>
                  </div>
                  <span className="text-[11px] font-sans text-slate-400 hidden sm:inline">{ioc.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Response */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              4. Recommended SOC Response & Quarantine Action
            </h4>
            <div className="p-3.5 bg-red-950/20 rounded-lg border border-red-500/30 text-xs text-red-200 leading-relaxed font-mono">
              {report.recommendedAction}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
