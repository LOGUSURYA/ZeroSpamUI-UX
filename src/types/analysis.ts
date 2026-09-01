export type Verdict = 'SAFE' | 'SUSPICIOUS' | 'HIGH_RISK' | 'PHISHING';

export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type IndicatorType = 
  | 'SENDER'
  | 'DOMAIN'
  | 'BRAND_SIMILARITY'
  | 'URL'
  | 'KEYWORD'
  | 'URGENCY'
  | 'LINK'
  | 'ATTACHMENT';

export type IocType = 'DOMAIN' | 'URL' | 'EMAIL' | 'IP' | 'HASH';

export interface IndicatorDto {
  indicatorType: IndicatorType;
  indicatorName: string;
  severity: Severity;
  score: number;
  description: string;
  evidence: string;
  detectedValue?: string;
}

export interface UrlDto {
  url: string;
  domain: string;
  protocol: string;
  isHttps: boolean;
  isSuspicious: boolean;
  riskScore: number;
  reason: string;
}

export interface AttachmentDto {
  fileName: string;
  fileType?: string;
  fileSize: number;
}

export interface AttachmentResponseDto extends AttachmentDto {
  isSuspicious: boolean;
  reason: string;
}

export interface IocDto {
  iocType: IocType;
  iocValue: string;
  description: string;
}

export interface ScoreBreakdownDto {
  category: string;
  points: number;
  description: string;
}

export interface BrandSimilarityDto {
  brand: string;
  domain: string;
  similarity: number;
  severity: string;
  reason: string;
}

export interface EmailAnalysisRequest {
  senderEmail: string;
  senderName?: string;
  subject?: string;
  body: string;
  attachments?: AttachmentDto[];
}

export interface UrlScanRequest {
  url: string;
}

export interface FeatureWeightDto {
  feature: string;
  weight: number;
  polarity: 'THREAT' | 'BENIGN';
  description: string;
}

export interface CoercionVectorDto {
  urgency: number;
  fearAndSuspension: number;
  authorityImpersonation: number;
  financialLure: number;
  dominantVector: string;
}

export interface MlAnalysisResultDto {
  mlProbability: number;
  predictedIntent: string;
  intentConfidence: number;
  featureImportance: FeatureWeightDto[];
  coercionVector: CoercionVectorDto;
}

export interface AnalysisResponse {
  analysisId: string;
  senderEmail: string;
  senderName?: string;
  subject?: string;
  body: string;
  riskScore: number;
  verdict: Verdict;
  summary: string;
  recommendation: string;
  indicators: IndicatorDto[];
  urls: UrlDto[];
  attachments: AttachmentResponseDto[];
  iocs: IocDto[];
  scoreBreakdown: ScoreBreakdownDto[];
  brandSimilarity?: BrandSimilarityDto;
  mlAnalysis?: MlAnalysisResultDto;
  createdAt: string;
}
