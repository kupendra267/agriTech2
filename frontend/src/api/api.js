import axios from 'axios';

// Dynamic API base URL: defaults to relative /api or custom VITE_API_BASE_URL env variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60s timeout for image diagnosis and AI query
});

// Interceptor to inject JWT token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('agritech_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (phone, password) => {
    const response = await api.post('/auth/login', { phone, password });
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
};

export const serviceAPI = {
  create: async (formData) => {
    const response = await api.post('/services', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  list: async (filters = {}) => {
    const response = await api.get('/services', { params: filters });
    return response.data;
  },
  toggleStatus: async (id, newStatus) => {
    const response = await api.patch(`/services/${id}/status`, {
      availability_status: newStatus,
    });
    return response.data;
  },
};

export const bookingAPI = {
  create: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },
  listByFarmer: async (farmerId) => {
    const response = await api.get(`/bookings/farmer/${farmerId}`);
    return response.data;
  },
  listAll: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },
};

export const chatAPI = {
  sendQuery: async (message, file = null, sessionId = 'default-session') => {
    const formData = new FormData();
    if (message) formData.append('message', message);
    if (file) formData.append('image', file);
    if (sessionId) formData.append('sessionId', sessionId);

    const response = await api.post('/chat/query', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  getHistory: async (sessionId = 'default-session') => {
    const response = await api.get(`/chat/history/${sessionId}`);
    return response.data;
  },
};

export const smsAPI = {
  sendSMS: async (phone, message) => {
    const response = await api.post('/sms/send', { phone, message });
    return response.data;
  },
  sendOTP: async (phone) => {
    const response = await api.post('/sms/send-otp', { phone });
    return response.data;
  },
  verifyOTP: async (phone, otp) => {
    const response = await api.post('/sms/verify-otp', { phone, otp });
    return response.data;
  }
};

export default api;
