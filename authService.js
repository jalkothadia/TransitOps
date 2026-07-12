import apiClient from './axios';

export const authService = {
  login: async (email, password) => {
    const res = await apiClient.post('/auth/login', { email, password });
    if (res.data && res.data.success) {
      localStorage.setItem('transitops_token', res.data.data.token);
      localStorage.setItem('transitops_user', JSON.stringify(res.data.data.user));
    }
    return res.data;
  },

  register: async (userData) => {
    const res = await apiClient.post('/auth/register', userData);
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('transitops_token');
    localStorage.removeItem('transitops_user');
  },

  getProfile: async () => {
    const res = await apiClient.get('/auth/profile');
    return res.data;
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('transitops_user');
    return user ? JSON.parse(user) : null;
  }
};

export default authService;
