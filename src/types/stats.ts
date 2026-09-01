export interface TimeSeriesPoint {
  date: string;
  count: number;
  phishingCount: number;
  avgScore: number;
}

export interface BrandStat {
  brand: string;
  detections: number;
  percentage: number;
}

export interface IndicatorTypeStat {
  type: string;
  count: number;
  severity: string;
}

export interface DomainStat {
  domain: string;
  count: number;
}

export interface DashboardStatsDto {
  totalAnalyzed: number;
  phishingDetected: number;
  highRiskDetected: number;
  suspiciousDetected: number;
  safeDetected: number;
  averageRiskScore: number;
  openIncidents: number;
  resolvedIncidents: number;
  activityTrend: TimeSeriesPoint[];
  topTargetedBrands: BrandStat[];
  topIndicators: IndicatorTypeStat[];
  topSuspiciousDomains: DomainStat[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
  timestamp: string;
}
