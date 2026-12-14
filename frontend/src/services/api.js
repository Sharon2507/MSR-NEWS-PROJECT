
import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL;

const API_BASE_URL =
  configuredApiUrl && configuredApiUrl !== 'undefined'
    ? configuredApiUrl.replace(/\/+$/, '')
    : 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem('msr_access_token') ||
    sessionStorage.getItem('msr_access_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function apiRequest(endpoint, options = {}) {
  try {
    const isFormData = options.body instanceof FormData;

    const response = await api.request({
      url: endpoint,
      method: options.method || 'GET',
      data: options.body,
      headers: {
        ...options.headers,
        ...(isFormData ? { 'Content-Type': undefined } : {}),
      },
    });

    return response.data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);

    if (error.response?.status === 401) {
      localStorage.removeItem('msr_access_token');
      sessionStorage.removeItem('msr_access_token');
    }

    const message =
      error.response?.data?.detail ||
      error.response?.data?.error?.message ||
      error.response?.data?.message ||
      error.message ||
      'Unable to connect to the server';

    throw new Error(message);
  }
}

export default api;
