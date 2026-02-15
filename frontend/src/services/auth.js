import API from './api';

export const registerUser = (userData) => API.post('/auth/register/user', userData);
export const registerStoreOwner = (storeData) => API.post('/auth/register/store-owner', storeData);
export const login = (credentials) => API.post('/auth/login', credentials);
export const getStores = () => API.get('/stores');
export const rateStore = (storeId, rating) => API.post(`/stores/${storeId}/rate`, { rating });
export const getStoreOwnerDashboard = () => API.get('/stores/owner/dashboard');
export const getAdminStores = () => API.get('/stores/admin/all');
export const getAdminUsers = () => API.get('/admin/users');
export const deleteStore = (storeId) => API.delete(`/stores/${storeId}`);
export const deleteUser = (userId) => API.delete(`/admin/users/${userId}`);