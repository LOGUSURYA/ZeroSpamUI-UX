import api from './api';
import { DashboardStatsDto, ApiResponse } from '../types/stats';

export const statsService = {
  async getDashboardStats(): Promise<DashboardStatsDto> {
    const res = await api.get<ApiResponse<DashboardStatsDto>>('/dashboard/stats');
    return res.data.data;
  },
};
