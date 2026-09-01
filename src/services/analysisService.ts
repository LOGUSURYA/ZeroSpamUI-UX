import api from './api';
import { AnalysisResponse, EmailAnalysisRequest, UrlScanRequest } from '../types/analysis';
import { ApiResponse } from '../types/stats';

export const analysisService = {
  async analyzeEmail(payload: EmailAnalysisRequest): Promise<AnalysisResponse> {
    const res = await api.post<ApiResponse<AnalysisResponse>>('/analysis/email', payload);
    return res.data.data;
  },

  async scanUrl(payload: UrlScanRequest): Promise<AnalysisResponse> {
    const res = await api.post<ApiResponse<AnalysisResponse>>('/analysis/url', payload);
    return res.data.data;
  },

  async getAnalysis(id: string): Promise<AnalysisResponse> {
    const res = await api.get<ApiResponse<AnalysisResponse>>(`/analysis/${id}`);
    return res.data.data;
  },

  async getRecentAnalyses(): Promise<AnalysisResponse[]> {
    const res = await api.get<ApiResponse<AnalysisResponse[]>>('/analysis/recent');
    return res.data.data;
  },

  async getAllAnalyses(page = 0, size = 10, verdict?: string, query?: string): Promise<{ content: AnalysisResponse[]; totalElements: number; totalPages: number }> {
    const params: Record<string, any> = { page, size };
    if (verdict) params.verdict = verdict;
    if (query) params.query = query;
    const res = await api.get<ApiResponse<any>>('/analysis', { params });
    return res.data.data;
  },

  async deleteAnalysis(id: string): Promise<void> {
    await api.delete(`/analysis/${id}`);
  },
};
