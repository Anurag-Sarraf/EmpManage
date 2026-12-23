import api from './api';

// Register new user
export const register = async (userData) => {
    const response = await api.post('/register', userData);
    return response.data;
};

// Login user
export const login = async (credentials) => {
    const response = await api.post('/login', credentials);
    return response.data;
};

// Logout user
export const logout = async () => {
    const response = await api.post('/logout');
    return response.data;
};

// Get logged-in user profile
export const getCurrentUser = async () => {
    const response = await api.get('/me');
    return response.data;
};

// Update logged-in user profile
export const updateProfile = async (userData) => {
    const response = await api.put('/me', userData);
    return response.data;
};