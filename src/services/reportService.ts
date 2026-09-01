import api from './api';
import { ReportDto } from '../types/report';
import { ApiResponse } from '../types/stats';

export const reportService = {
  async generateReport(analysisId: string): Promise<ReportDto> {
    const res = await api.post<ApiResponse<ReportDto>>(`/reports/${analysisId}`);
    return res.data.data;
  },

  async getReport(reportId: string): Promise<ReportDto> {
    const res = await api.get<ApiResponse<ReportDto>>(`/reports/${reportId}`);
    return res.data.data;
  },

  async downloadPdf(reportId: string): Promise<Blob> {
    const res = await api.get(`/reports/${reportId}/download`, {
      responseType: 'blob',
    });
    return res.data;
  },
};
