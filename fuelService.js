import apiClient from './axios';

export const fuelService = {
  getAll: async () => {
    const res = await apiClient.get('/fuel');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/fuel/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/fuel', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/fuel/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/fuel/${id}`);
    return res.data.success;
  }
};

export default fuelService;
