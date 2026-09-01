import { IndicatorDto, IocDto, ScoreBreakdownDto, UrlDto, Verdict } from './analysis';

export type IncidentStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE';

export interface ReportDto {
  reportId: string;
  analysisId: string;
  title: string;
  summary: string;
  verdict: Verdict;
  riskScore: number;
  recommendedAction: string;
  reportContent: string;
  status: IncidentStatus;
  analystNotes?: string;
  senderEmail: string;
  subject?: string;
  createdAt: string;
  updatedAt: string;
  indicators: IndicatorDto[];
  iocs: IocDto[];
  urls: UrlDto[];
  scoreBreakdown?: ScoreBreakdownDto[];
}
