import apiClient from './axios';

export const driverService = {
  getAll: async () => {
    const res = await apiClient.get('/drivers');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/drivers/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/drivers', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/drivers/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/drivers/${id}`);
    return res.data.success;
  }
};

export default driverService;
