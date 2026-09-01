import api from './api';
import { IndicatorDto } from '../types/analysis';
import { ApiResponse } from '../types/stats';

export const threatIntelService = {
  async getThreatIntel(): Promise<any> {
    const res = await api.get<ApiResponse<any>>('/threat-intel');
    return res.data.data;
  },

  async getIndicators(): Promise<IndicatorDto[]> {
    const res = await api.get<ApiResponse<IndicatorDto[]>>('/indicators');
    return res.data.data;
  },
};
