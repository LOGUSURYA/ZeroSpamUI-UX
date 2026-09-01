import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { IncidentModal } from '../components/incidents/IncidentModal';
import { VerdictBadge } from '../components/analysis/VerdictBadge';
import { LoadingSkeleton, EmptyState, ErrorState } from '../components/common/LoadingSkeleton';
import { incidentService } from '../services/incidentService';
import { useToast } from '../context/ToastContext';
import { IncidentDto } from '../types/incident';
import { IncidentStatus } from '../types/report';
import { formatDate, truncate } from '../utils/formatters';
import { 
  AlertOctagon, 
  Search, 
  Filter, 
  MessageSquare, 
  ShieldAlert, 
  Trash2, 
  ExternalLink,
  Edit3
} from 'lucide-react';

export const Incidents: React.FC = () => {
  const [incidents, setIncidents] = useState<IncidentDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIncident, setSelectedIncident] = useState<IncidentDto | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { success, error } = useToast();

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const res = await incidentService.getIncidents(0, 50, statusFilter, searchQuery);
      setIncidents(res.content || []);
    } catch (err: any) {
      console.error('Failed to load incidents', err);
      error(err.message || 'Failed to fetch incidents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [statusFilter, searchQuery]);

  const handleOpenIncident = (inc: IncidentDto) => {
    setSelectedIncident(inc);
    setIsModalOpen(true);
  };

  const handleDeleteIncident = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this incident record?')) return;

    try {
      await incidentService.deleteIncident(id);
      success('Incident record deleted');
      fetchIncidents();
    } catch (err: any) {
      error(err.message || 'Failed to delete incident');
    }
  };

  const statusTabs: { label: string; value: string }[] = [
    { label: 'All Incidents', value: 'ALL' },
    { label: 'Open', value: 'OPEN' },
    { label: 'Investigating', value: 'INVESTIGATING' },
    { label: 'Resolved', value: 'RESOLVED' },
    { label: 'False Positive', value: 'FALSE_POSITIVE' },
  ];

  return (
    <Layout title="Incident Triage & Response Board" subtitle="Manage SOC investigations, assign status playbooks, and document analyst forensic notes.">
      <div className="space-y-6">
        {/* Filter and Search Bar */}
        <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {statusTabs.map((t) => (
              <button
                key={t.value}
                onClick={() => setStatusFilter(t.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  statusFilter === t.value
                    ? 'bg-cyan-600 text-white shadow-cyber-sm'
                    : 'text-slate-400 hover:text-white hover:bg-[#132744]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, sender, ID..."
              className="cyber-input pl-9 text-xs"
            />
          </div>
        </div>

        {/* Incidents Table / Cards */}
        {loading ? (
          <LoadingSkeleton rows={5} />
        ) : incidents.length === 0 ? (
          <EmptyState
            title="No Incidents Found"
            description="No active incidents match the current filters. Run a new email analysis to generate incident alerts."
            icon={<AlertOctagon className="w-8 h-8" />}
          />
        ) : (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#081220] text-slate-400 font-mono text-[11px] uppercase tracking-wider border-b border-[#1E3A5F]">
                  <tr>
                    <th className="py-3 px-4">Incident ID</th>
                    <th className="py-3 px-4">Threat Summary</th>
                    <th className="py-3 px-4">Sender</th>
                    <th className="py-3 px-4">Risk & Verdict</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Discovered</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E3A5F]/50 font-sans">
                  {incidents.map((inc) => (
                    <tr
                      key={inc.id}
                      onClick={() => handleOpenIncident(inc)}
                      className="hover:bg-[#132744]/40 transition-colors cursor-pointer group"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-cyan-300">
                        {inc.id.substring(0, 12)}...
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-semibold text-slate-200 truncate">{inc.title}</div>
                        <div className="text-[11px] text-slate-400 truncate">{inc.summary}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300 truncate max-w-[150px]">
                        {inc.senderEmail}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <VerdictBadge verdict={inc.verdict} size="sm" />
                          <span className="font-mono font-bold text-slate-300">{inc.riskScore}/100</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                          inc.status === 'OPEN' ? 'bg-red-950/80 text-red-300 border border-red-800' :
                          inc.status === 'INVESTIGATING' ? 'bg-amber-950/80 text-amber-300 border border-amber-800' :
                          inc.status === 'RESOLVED' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800' :
                          'bg-slate-800 text-slate-300 border border-slate-700'
                        }`}>
                          {inc.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400">
                        {formatDate(inc.createdAt)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleOpenIncident(inc); }}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-cyan-600 hover:text-white text-slate-400 transition-colors"
                            title="Triage Incident"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteIncident(inc.id, e)}
                            className="p-1.5 rounded bg-[#050B14] hover:bg-red-600 hover:text-white text-slate-400 transition-colors"
                            title="Delete Record"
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

      <IncidentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        incident={selectedIncident}
        onIncidentUpdated={() => {
          setIsModalOpen(false);
          fetchIncidents();
        }}
      />
    </Layout>
  );
};
