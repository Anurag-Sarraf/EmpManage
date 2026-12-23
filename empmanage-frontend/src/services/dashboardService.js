import api from './api';


// Get dashboard summary

export const getDashboardSummary = async () => {

    const response = await api.get('/dashboard/summary');

    return response.data;

};


// Get department statistics

export const getDepartmentStats = async () => {

    const response = await api.get('/dashboard/departments');

    return response.data;

};


// Get employee status statistics

export const getEmployeeStatusStats = async () => {

    const response = await api.get('/dashboard/status');

    return response.data;

};


// Get recent employees

export const getRecentEmployees = async () => {

    const response = await api.get('/dashboard/recent-employees');

    return response.data;

};