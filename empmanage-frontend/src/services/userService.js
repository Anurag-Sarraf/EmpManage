import api from './api';

// Get all registered users
export const getAllUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

// Get user by ID
export const getUserById = async (id) => {
    const response = await api.get(`/user/${id}`);
    return response.data;
};

// Update user
export const updateUser = async (id, userData) => {
    const response = await api.put(
        `/update-user/${id}`,
        userData
    );

    return response.data;
};

// Delete user
export const deleteUser = async (id) => {
    await api.delete(`/delete/${id}`);
};

// Get users by role
export const getUsersByRole = async (role) => {
    const response = await api.get(`/users/role/${role}`);
    return response.data;
};

// Count all users
export const countUsers = async () => {
    const response = await api.get('/users/count');
    return response.data;
};

// Count users by role
export const countUsersByRole = async (role) => {
    const response = await api.get(`/users/count/${role}`);
    return response.data;
};

// Get current logged-in user
export const getMyProfile = async () => {

    const response = await api.get('/me');

    return response.data;

};


// Update current logged-in user
export const updateMyProfile = async (userData) => {

    const response = await api.put('/me', userData);

    return response.data;

};