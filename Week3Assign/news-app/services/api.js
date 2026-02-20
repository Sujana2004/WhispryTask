// services/api.js
import axios from 'axios';
import Constants from 'expo-constants';

// Get backend URL from config
const BACKEND_URL = Constants.expoConfig?.extra?.backendUrl || 'http://localhost:8000';

// Create axios instance for backend
const api = axios.create({
  baseURL: BACKEND_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - log requests
api.interceptors.request.use(
  (config) => {
    console.log(`📡 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.message);
    
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    }
    
    if (!error.response) {
      throw new Error('Cannot connect to server. Check your connection.');
    }
    
    throw new Error(error.response?.data?.detail || 'Something went wrong');
  }
);

// ============================================
// API FUNCTIONS
// ============================================

// Get all news (with optional filters)
export const getAllNews = async (params = {}) => {
  const response = await api.get('/news', { params });
  return response.data;
};

// Get news by city
export const getNewsByCity = async (city) => {
  const response = await api.get('/news', {
    params: { city }
  });
  return response.data;
};

// Get news by category
export const getNewsByCategory = async (category) => {
  const response = await api.get('/news', {
    params: { category }
  });
  return response.data;
};

// Get single news article
export const getNewsById = async (id) => {
  const response = await api.get(`/news/${id}`);
  return response.data;
};

// Get available cities
export const getCities = async () => {
  const response = await api.get('/cities');
  return response.data;
};

// Get available categories
export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};

// Create new article
export const createNews = async (newsData) => {
  const response = await api.post('/news', newsData);
  return response.data;
};

// Update article
export const updateNews = async (id, newsData) => {
  const response = await api.put(`/news/${id}`, newsData);
  return response.data;
};

// Delete article
export const deleteNews = async (id) => {
  const response = await api.delete(`/news/${id}`);
  return response.data;
};

export default api;