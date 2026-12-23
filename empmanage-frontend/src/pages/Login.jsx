import { useState, useEffect } from 'react';

import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import {
    Building2,
    User,
    LockKeyhole,
    Eye,
    EyeOff,
    LogIn,
    ShieldCheck
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import '../styles/auth.css';

function Login() {

    useEffect(() => {

    const message = sessionStorage.getItem(
        'profileUpdateMessage'
    );

    if (message) {

        sessionStorage.removeItem(
            'profileUpdateMessage'
        );

        toast.success(message);

    }

}, []);

    const { login, isAuthenticated, loading } = useAuth();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);

    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState('');


    // Handle input changes

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');

    };


    // Handle login

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (submitting) return;

        setError('');

        if (!formData.username.trim() || !formData.password.trim()) {

            setError('Username and password are required.');

            return;

        }

        setSubmitting(true);

        try {

            const user = await login({
                username: formData.username.trim(),
                password: formData.password
            });

            toast.success(`Welcome back, ${user.firstname}!`);

            navigate('/', { replace: true });

        } catch (error) {

            const message =
                error.response?.data?.message ||
                'Unable to sign in. Please try again.';

            setError(message);

            toast.error(message);

        } finally {

            setSubmitting(false);

        }

    };


    // Wait for session verification

    if (loading) {

        return (
            <div className="auth-page">

                <div className="spinner-border text-primary"
                    role="status">

                    <span className="visually-hidden">
                        Loading...
                    </span>

                </div>

            </div>
        );

    }


    // Redirect already logged-in users

    if (isAuthenticated) {

        return <Navigate to="/" replace />;

    }


    return (

        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">

                    <div className="auth-logo">
                        <Building2 size={30} />
                    </div>

                    <h2 className="auth-brand">
                        Emp<span>Manage</span>
                    </h2>

                    <h1>Welcome back</h1>

                    <p>Sign in to access your workspace.</p>

                </div>


                {error && (

                    <div className="auth-error" role="alert">
                        {error}
                    </div>

                )}


                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >

                    {/* Username */}

                    <div className="auth-field">

                        <label htmlFor="username">
                            Username
                        </label>

                        <div className="auth-input-wrapper">

                            <User size={18}
                                className="auth-input-icon" />

                            <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Enter your username"
                                value={formData.username}
                                onChange={handleChange}
                                autoComplete="username"
                                disabled={submitting}
                                required
                            />

                        </div>

                    </div>


                    {/* Password */}

                    <div className="auth-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="auth-input-wrapper">

                            <LockKeyhole size={18}
                                className="auth-input-icon" />

                            <input
                                type={showPassword
                                    ? 'text'
                                    : 'password'}
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                disabled={submitting}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={showPassword
                                    ? 'Hide password'
                                    : 'Show password'}
                            >

                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}

                            </button>

                        </div>

                    </div>


                    {/* Login Button */}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={submitting}
                    >

                        {submitting ? (

                            <>
                                <span className="spinner-border
                                    spinner-border-sm" />

                                Signing in...
                            </>

                        ) : (

                            <>
                                <LogIn size={18} />
                                Sign in
                            </>

                        )}

                    </button>

                </form>


                <div className="auth-switch">

                    Don't have an account?{' '}

                    <Link to="/register">
                        Register
                    </Link>

                </div>


                <div className="auth-security">

                    <ShieldCheck size={16} />

                    <span>Session-based authentication</span>

                </div>

            </div>

        </div>

    );

}



export default Login;