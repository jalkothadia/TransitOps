import apiClient from './axios';

export const maintenanceService = {
  getAll: async () => {
    const res = await apiClient.get('/maintenance');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/maintenance/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/maintenance', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/maintenance/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/maintenance/${id}`);
    return res.data.success;
  }
};

export default maintenanceService;
