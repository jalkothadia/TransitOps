import apiClient from './axios';

export const vehicleService = {
  getAll: async () => {
    const res = await apiClient.get('/vehicles');
    return res.data.data;
  },
  
  getById: async (id) => {
    const res = await apiClient.get(`/vehicles/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/vehicles', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/vehicles/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/vehicles/${id}`);
    return res.data.success;
  }
};

export default vehicleService;
