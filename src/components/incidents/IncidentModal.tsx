import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { IncidentDto } from '../../types/incident';
import { IncidentStatus } from '../../types/report';
import { incidentService } from '../../services/incidentService';
import { useToast } from '../../context/ToastContext';
import { VerdictBadge } from '../analysis/VerdictBadge';
import { formatDate } from '../../utils/formatters';
import { 
  AlertOctagon, 
  Send, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  UserCheck 
} from 'lucide-react';

interface IncidentModalProps {
  isOpen: boolean;
  onClose: () => void;
  incident: IncidentDto | null;
  onIncidentUpdated: () => void;
}

export const IncidentModal: React.FC<IncidentModalProps> = ({
  isOpen,
  onClose,
  incident,
  onIncidentUpdated,
}) => {
  const [newNote, setNewNote] = useState('');
  const [updating, setUpdating] = useState(false);
  const { success, error } = useToast();

  if (!incident) return null;

  const handleStatusChange = async (newStatus: IncidentStatus) => {
    try {
      setUpdating(true);
      await incidentService.updateStatus(incident.id, newStatus);
      success(`Incident status updated to ${newStatus}`);
      onIncidentUpdated();
    } catch (err: any) {
      error(err.message || 'Failed to update incident status');
    } finally {
      setUpdating(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      setUpdating(true);
      await incidentService.addNote(incident.id, newNote);
      setNewNote('');
      success('Analyst investigative note added');
      onIncidentUpdated();
    } catch (err: any) {
      error(err.message || 'Failed to add note');
    } finally {
      setUpdating(false);
    }
  };

  const statuses: IncidentStatus[] = ['OPEN', 'INVESTIGATING', 'RESOLVED', 'FALSE_POSITIVE'];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Incident Management: ${incident.title}`} maxWidth="2xl">
      <div className="space-y-6">
        {/* Incident Summary Header */}
        <div className="p-4 bg-[#050B14] rounded-xl border border-[#1E3A5F] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-slate-400 block mb-1">ID: {incident.id}</span>
            <div className="flex items-center gap-2">
              <VerdictBadge verdict={incident.verdict} size="sm" />
              <span className="text-xs font-mono font-bold text-slate-200">
                Score: {incident.riskScore}/100
              </span>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Update Triage Status
            </span>
            <div className="flex flex-wrap gap-1.5">
              {statuses.map((st) => (
                <button
                  key={st}
                  disabled={updating || incident.status === st}
                  onClick={() => handleStatusChange(st)}
                  className={`px-2.5 py-1 rounded text-xs font-bold font-mono transition-all ${
                    incident.status === st
                      ? 'bg-cyan-600 text-white shadow-cyber-sm'
                      : 'bg-[#132744] text-slate-300 hover:bg-[#1A365D] hover:text-white border border-[#1E3A5F]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Incident Details */}
        <div className="p-4 bg-[#081220] rounded-xl border border-[#1E3A5F] space-y-3 text-xs">
          <div>
            <span className="text-slate-400 font-semibold block mb-0.5">Threat Summary</span>
            <p className="text-slate-200 leading-relaxed">{incident.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1E3A5F]">
            <div>
              <span className="text-slate-400 font-semibold block">Sender</span>
              <span className="font-mono text-cyan-300 break-all">{incident.senderEmail}</span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold block">Discovered</span>
              <span className="font-mono text-slate-300">{formatDate(incident.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Analyst Notes Log */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            Analyst Investigation Notes & Timeline
          </div>

          <div className="p-3 bg-[#050B14] rounded-xl border border-[#1E3A5F] max-h-48 overflow-y-auto font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
            {incident.analystNotes || 'No analyst notes logged yet.'}
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add SOC analyst investigative note / mitigation log..."
              className="cyber-input text-xs"
            />
            <button
              type="submit"
              disabled={updating || !newNote.trim()}
              className="cyber-button-primary text-xs px-4 py-2 shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Log Note
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
};
