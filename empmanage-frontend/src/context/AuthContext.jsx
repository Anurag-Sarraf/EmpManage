import {
    useState,
    useEffect
} from 'react';

import AuthContext from './AuthContextBase.js';

import api from '../services/api';

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [authError, setAuthError] = useState(null);


    // Check existing session manually

    const checkAuth = async () => {

        setLoading(true);
        setAuthError(null);

        try {

            const response = await api.get('/me');

            setUser(response.data);

        } catch (error) {

            setUser(null);

            if (error.response?.status !== 401) {

                setAuthError(
                    'Unable to verify your session.'
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // Check authentication when application starts

    useEffect(() => {

        const controller = new AbortController();

        const verifySession = async () => {

            try {

                const response = await api.get('/me', {
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {

                    setUser(response.data);

                }

            } catch (error) {

                if (controller.signal.aborted) {

                    return;

                }

                setUser(null);

                if (error.response?.status !== 401) {

                    setAuthError(
                        'Unable to verify your session.'
                    );

                }

            } finally {

                if (!controller.signal.aborted) {

                    setLoading(false);

                }

            }

        };

        verifySession();

        return () => {

            controller.abort();

        };

    }, []);


    // Login

    const login = async (credentials) => {

        const response = await api.post(
            '/login',
            credentials
        );

        setUser(response.data);
        setAuthError(null);

        return response.data;

    };


    // Register

    const register = async (userData) => {

        const response = await api.post(
            '/register',
            userData
        );

        return response.data;

    };


    // Logout

    const logout = async () => {

        try {

            await api.post('/logout');

            setUser(null);
            setAuthError(null);

        } catch (error) {

            if (error.response?.status === 401) {

                setUser(null);
                setAuthError(null);

                return;

            }

            throw error;

        }

    };


    // Clear frontend authentication state

    const clearAuth = () => {

        setUser(null);

    };


    // Authentication and role information

    const isAuthenticated = Boolean(user);

    const role = user?.role || 'GUEST';

    const isAdmin = role === 'ADMIN';

    const isEmployee = role === 'EMPLOYEE';

    const isGuest = !user && !loading && !authError;


    return (

        <AuthContext.Provider
            value={{
                user,
                loading,
                authError,
                role,
                isAuthenticated,
                isAdmin,
                isEmployee,
                isGuest,
                login,
                register,
                logout,
                checkAuth,
                clearAuth
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}