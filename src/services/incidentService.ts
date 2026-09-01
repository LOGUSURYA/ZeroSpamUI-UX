import api from './api';
import { IncidentDto } from '../types/incident';
import { IncidentStatus } from '../types/report';
import { ApiResponse } from '../types/stats';

export const incidentService = {
  async getIncidents(page = 0, size = 10, status?: string, query?: string): Promise<{ content: IncidentDto[]; totalElements: number; totalPages: number }> {
    const params: Record<string, any> = { page, size };
    if (status && status !== 'ALL') params.status = status;
    if (query) params.query = query;
    const res = await api.get<ApiResponse<any>>('/incidents', { params });
    return res.data.data;
  },

  async getIncident(id: string): Promise<IncidentDto> {
    const res = await api.get<ApiResponse<IncidentDto>>(`/incidents/${id}`);
    return res.data.data;
  },

  async updateStatus(id: string, status: IncidentStatus): Promise<IncidentDto> {
    const res = await api.patch<ApiResponse<IncidentDto>>(`/incidents/${id}/status`, { status });
    return res.data.data;
  },

  async addNote(id: string, note: string): Promise<IncidentDto> {
    const res = await api.post<ApiResponse<IncidentDto>>(`/incidents/${id}/notes`, { note });
    return res.data.data;
  },

  async deleteIncident(id: string): Promise<void> {
    await api.delete(`/incidents/${id}`);
  },
};
