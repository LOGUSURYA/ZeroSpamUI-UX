import api from './api';
import { AuthResponse, User } from '../types/auth';
import { ApiResponse } from '../types/stats';

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/login', { email, password });
    const authData = res.data.data;
    if (authData.token) {
      localStorage.setItem('zerospam_token', authData.token);
      localStorage.setItem('zerospam_user', JSON.stringify({
        uuid: authData.uuid,
        email: authData.email,
        fullName: authData.fullName,
        role: authData.role,
      }));
    }
    return authData;
  },

  async register(fullName: string, email: string, password: string, role = 'ANALYST'): Promise<AuthResponse> {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', { fullName, email, password, role });
    const authData = res.data.data;
    if (authData.token) {
      localStorage.setItem('zerospam_token', authData.token);
      localStorage.setItem('zerospam_user', JSON.stringify({
        uuid: authData.uuid,
        email: authData.email,
        fullName: authData.fullName,
        role: authData.role,
      }));
    }
    return authData;
  },

  logout(): void {
    localStorage.removeItem('zerospam_token');
    localStorage.removeItem('zerospam_user');
    localStorage.removeItem('phishguard_token');
    localStorage.removeItem('phishguard_user');
  },

  getCurrentUser(): User | null {
    const userJson = localStorage.getItem('zerospam_user') || localStorage.getItem('phishguard_user');
    if (!userJson) return null;
    try {
      return JSON.parse(userJson) as User;
    } catch {
      return null;
    }
  },

  getStoredToken(): string | null {
    return localStorage.getItem('zerospam_token') || localStorage.getItem('phishguard_token');
  },
};
