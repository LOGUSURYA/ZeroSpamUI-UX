import { Severity, Verdict } from './analysis';
import { IncidentStatus } from './report';

export interface IncidentDto {
  id: string;
  reportId: string;
  analysisId: string;
  title: string;
  summary: string;
  verdict: Verdict;
  riskScore: number;
  severity: Severity;
  status: IncidentStatus;
  senderEmail: string;
  subject?: string;
  analystNotes?: string;
  indicatorCount: number;
  iocCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface IncidentStatusUpdateRequest {
  status: IncidentStatus;
}

export interface AnalystNoteRequest {
  note: string;
}
