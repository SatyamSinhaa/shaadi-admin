import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8080'; // Local development
const API_BASE_URL = 'https://hamarjodi-backend-trwgz.ondigitalocean.app'; // Production backend on Render

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Stats API
export const getStats = async () => {
  const response = await api.get('/admin/api/stats');
  return response.data;
};

// Users API
export const getUsers = async () => {
  const response = await api.get('/admin/api/users');
  return response.data;
};

export const getUserById = async (id) => {
  const response = await api.get(`/admin/users/${id}`);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.post(`/admin/users/${id}/delete`);
  return response.data;
};

// Plans API
export const getPlans = async () => {
  const response = await api.get('/admin/api/plans');
  return response.data;
};

export const createPlan = async (plan) => {
  const response = await api.post('/admin/api/plans', plan);
  return response.data;
};

export const updatePlan = async (id, plan) => {
  const response = await api.put(`/admin/api/plans/${id}`, plan);
  return response.data;
};

export const deletePlan = async (id) => {
  const response = await api.delete(`/admin/api/plans/${id}`);
  return response.data;
};

// Subscriptions API
export const giveSubscription = async (userId, planId, durationMonths) => {
  const response = await api.post(`/admin/api/users/${userId}/give-subscription`, {
    planId,
    durationMonths,
  });
  return response.data;
};

export const revokeSubscription = async (userId) => {
  const response = await api.post(`/admin/api/users/${userId}/revoke-subscription`);
  return response.data;
};

export default api;
