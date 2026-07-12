import apiClient from './axios';

export const tripService = {
  getAll: async () => {
    const res = await apiClient.get('/trips');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/trips/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/trips', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/trips/${id}`, data);
    return res.data.data;
  },

  dispatch: async (id) => {
    const res = await apiClient.patch(`/trips/${id}/dispatch`);
    return res.data.data;
  },

  complete: async (id, actualDistance, fuelConsumed) => {
    const res = await apiClient.patch(`/trips/${id}/complete`, { actualDistance, fuelConsumed });
    return res.data.data;
  },

  cancel: async (id) => {
    const res = await apiClient.patch(`/trips/${id}/cancel`);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/trips/${id}`);
    return res.data.success;
  }
};

export default tripService;
