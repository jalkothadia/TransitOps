import apiClient from './axios';

export const expenseService = {
  getAll: async () => {
    const res = await apiClient.get('/expenses');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/expenses/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await apiClient.post('/expenses', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await apiClient.put(`/expenses/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/expenses/${id}`);
    return res.data.success;
  }
};

export default expenseService;
