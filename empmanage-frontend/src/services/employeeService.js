import api from './api';


// Add employee

export const addEmployee = async (employeeData) => {

    const response = await api.post(
        '/add-employee',
        employeeData
    );

    return response.data;
};


// Get all employees

export const getAllEmployees = async () => {

    const response = await api.get('/all-employees');

    return response.data;
};


// Get employee by ID

export const getEmployeeById = async (id) => {

    const response = await api.get(`/single-emp/${id}`);

    return response.data;
};


// Update employee

export const updateEmployee = async (id, employeeData) => {

    const response = await api.put(
        `/update-employee/${id}`,
        employeeData
    );

    return response.data;
};


// Delete employee

export const deleteEmployee = async (id) => {

    await api.delete(`/delete-employee/${id}`);

};


// Search employee by name

export const searchEmployees = async (name) => {

    const response = await api.get('/search-employee', {
        params: { name }
    });

    return response.data;
};


// Filter employees by department

export const getEmployeesByDepartment = async (department) => {

    const response = await api.get(
        `/employees/department/${encodeURIComponent(department)}`
    );

    return response.data;
};


// Filter employees by status

export const getEmployeesByStatus = async (status) => {

    const response = await api.get(
        `/employees/status/${status}`
    );

    return response.data;
};


// Search employees by designation

export const searchByDesignation = async (designation) => {

    const response = await api.get('/employees/designation', {
        params: { designation }
    });

    return response.data;
};


// Pagination, sorting, searching and filtering

export const getPaginatedEmployees = async ({
    page = 0,
    size = 10,
    sortBy = 'id',
    direction = 'asc',
    name = '',
    department = '',
    status = ''
} = {}, signal) => {

    const response = await api.get('/employees/paginated', {

        params: {
            page,
            size,
            sortBy,
            direction,
            name: name || undefined,
            department: department || undefined,
            status: status || undefined
        },

        signal

    });

    return response.data;
};