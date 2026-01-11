import api from '../lib/api';
import { College } from '../types';
import { PageResponse } from '../types/api';

export const collegeService = {
  getAll: async (params: any) => {
    const { data } = await api.get<PageResponse<College>>('/colleges', { params });
    return data;
  },

  getById: async (id: number | string) => {
    const { data } = await api.get<College>(`/colleges/${id}`);
    return data;
  },

  getEligibility: async (params: { exam: string; percentile: number }) => {
    const { data } = await api.get<College[]>('/colleges/eligibility', { params });
    return data;
  },

  create: async (college: Partial<College>) => {
    const { data } = await api.post<College>('/admin/colleges', college);
    return data;
  },

  update: async (id: string, college: Partial<College>) => {
    const { data } = await api.put<College>(`/admin/colleges/${id}`, college);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/admin/colleges/${id}`);
  },

  importCsv: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/admin/colleges/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }
};
