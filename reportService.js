import apiClient from './axios';

export const reportService = {
  getDashboard: async () => {
    const res = await apiClient.get('/reports/dashboard');
    return res.data.data;
  },

  getVehicleROI: async () => {
    const res = await apiClient.get('/reports/vehicle-roi');
    return res.data.data;
  },

  getFuelEfficiency: async () => {
    const res = await apiClient.get('/reports/fuel-efficiency');
    return res.data.data;
  },

  getMonthlySummary: async () => {
    const res = await apiClient.get('/reports/monthly-summary');
    return res.data.data;
  }
};

export default reportService;
