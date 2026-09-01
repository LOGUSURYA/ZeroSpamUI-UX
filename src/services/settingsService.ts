import api from './api';

export interface MonitoredBrandDto {
  id?: number;
  name: string;
  primaryDomain: string;
  monitoredUrls?: string;
  monitoredUrlList?: string[];
  keywords?: string;
  keywordList?: string[];
  strictDomainMatch?: boolean;
  typosquattingSensitivity?: 'HIGH' | 'MEDIUM' | 'LOW';
  blockSubdomainSpoofing?: boolean;
  alertOnExternalLoginPaths?: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestConditionRequest {
  url: string;
  specificBrandId?: number;
}

export interface TestConditionResponse {
  testedUrl: string;
  extractedDomain: string;
  isLegitimate: boolean;
  isImpersonation: boolean;
  matchedBrand: string;
  primaryDomain: string;
  riskScore: number;
  verdict: string;
  triggeredConditions: string[];
  forensicEvidence: string[];
  recommendation: string;
}

export const settingsService = {
  getBrands: async (): Promise<MonitoredBrandDto[]> => {
    const res = await api.get('/settings/brands');
    return res.data.data;
  },

  getBrandById: async (id: number): Promise<MonitoredBrandDto> => {
    const res = await api.get(`/settings/brands/${id}`);
    return res.data.data;
  },

  createBrand: async (brand: Partial<MonitoredBrandDto>): Promise<MonitoredBrandDto> => {
    const res = await api.post('/settings/brands', brand);
    return res.data.data;
  },

  updateBrand: async (id: number, brand: Partial<MonitoredBrandDto>): Promise<MonitoredBrandDto> => {
    const res = await api.put(`/settings/brands/${id}`, brand);
    return res.data.data;
  },

  deleteBrand: async (id: number): Promise<void> => {
    await api.delete(`/settings/brands/${id}`);
  },

  resetDefaultBrands: async (): Promise<MonitoredBrandDto[]> => {
    const res = await api.post('/settings/brands/reset-defaults');
    return res.data.data;
  },

  testUrlConditions: async (payload: TestConditionRequest): Promise<TestConditionResponse> => {
    const res = await api.post('/settings/brands/test-url', payload);
    return res.data.data;
  },
};

export default settingsService;
