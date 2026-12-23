import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Generate CSRF token
export const getCsrfToken = async () => {
    const response = await api.get('/csrf');
    return response.data.token;
};

// Request interceptor
api.interceptors.request.use(
    async (config) => {

        const method = config.method?.toUpperCase();

        const protectedMethods = [
            'POST',
            'PUT',
            'DELETE',
            'PATCH'
        ];

        if (protectedMethods.includes(method)) {

            const csrfToken = await getCsrfToken();

            config.headers['X-CSRF-TOKEN'] = csrfToken;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

export default api;