import { useState } from 'react';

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
    UserPlus,
    ShieldCheck
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import '../styles/auth.css';

function Register() {

    const {
        register,
        isAuthenticated,
        loading
    } = useAuth();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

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


    // Validate registration form

    const validateForm = () => {

        if (!formData.firstname.trim()) {

            return 'First name is required.';

        }

        if (!formData.lastname.trim()) {

            return 'Last name is required.';

        }

        if (formData.firstname.trim().length > 50 ||
            formData.lastname.trim().length > 50) {

            return 'Names cannot exceed 50 characters.';

        }

        const usernameLength =
            formData.username.trim().length;

        if (usernameLength < 4 || usernameLength > 50) {

            return 'Username must contain 4 to 50 characters.';

        }

        if (!formData.password.trim() ||
            formData.password.length < 8) {

            return 'Password must contain at least 8 characters.';

        }

        if (new TextEncoder().encode(formData.password).length > 72) {

            return 'Password cannot exceed 72 UTF-8 bytes.';

        }

        if (formData.password !== formData.confirmPassword) {

            return 'Passwords do not match.';

        }

        return '';

    };


    // Handle registration

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (submitting) return;

        setError('');

        const validationError = validateForm();

        if (validationError) {

            setError(validationError);

            return;

        }

        setSubmitting(true);

        try {

            const userData = {

                firstname: formData.firstname.trim(),

                lastname: formData.lastname.trim(),

                username: formData.username.trim(),

                password: formData.password

            };

            await register(userData);

            toast.success(
                'Account created successfully. Please sign in.'
            );

            navigate('/login', { replace: true });

        } catch (error) {

            const message =
                error.response?.data?.message ||
                'Registration failed. Please try again.';

            setError(message);

            toast.error(message);

        } finally {

            setSubmitting(false);

        }

    };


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


    if (isAuthenticated) {

        return <Navigate to="/" replace />;

    }


    return (

        <div className="auth-page">

            <div className="auth-card register-card">

                <div className="auth-header">

                    <div className="auth-logo">
                        <Building2 size={30} />
                    </div>

                    <h2 className="auth-brand">
                        Emp<span>Manage</span>
                    </h2>

                    <h1>Create your account</h1>

                    <p>Get started with EmpManage.</p>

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

                    {/* First Name and Last Name */}

                    <div className="auth-name-row">

                        <div className="auth-field">

                            <label htmlFor="firstname">
                                First name
                            </label>

                            <div className="auth-input-wrapper">

                                <User size={18}
                                    className="auth-input-icon" />

                                <input
                                    type="text"
                                    id="firstname"
                                    name="firstname"
                                    placeholder="First name"
                                    value={formData.firstname}
                                    onChange={handleChange}
                                    autoComplete="given-name"
                                    maxLength={50}
                                    disabled={submitting}
                                    required
                                />

                            </div>

                        </div>


                        <div className="auth-field">

                            <label htmlFor="lastname">
                                Last name
                            </label>

                            <div className="auth-input-wrapper">

                                <User size={18}
                                    className="auth-input-icon" />

                                <input
                                    type="text"
                                    id="lastname"
                                    name="lastname"
                                    placeholder="Last name"
                                    value={formData.lastname}
                                    onChange={handleChange}
                                    autoComplete="family-name"
                                    maxLength={50}
                                    disabled={submitting}
                                    required
                                />

                            </div>

                        </div>

                    </div>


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
                                placeholder="Choose a username"
                                value={formData.username}
                                onChange={handleChange}
                                autoComplete="username"
                                minLength={4}
                                maxLength={50}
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
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength={8}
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

                        <small className="auth-hint">

                            Use at least 8 characters.

                        </small>

                    </div>


                    {/* Confirm Password */}

                    <div className="auth-field">

                        <label htmlFor="confirmPassword">
                            Confirm password
                        </label>

                        <div className="auth-input-wrapper">

                            <LockKeyhole size={18}
                                className="auth-input-icon" />

                            <input
                                type={showConfirmPassword
                                    ? 'text'
                                    : 'password'}
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                disabled={submitting}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                                aria-label={showConfirmPassword
                                    ? 'Hide confirm password'
                                    : 'Show confirm password'}
                            >

                                {showConfirmPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}

                            </button>

                        </div>

                    </div>


                    {/* Register Button */}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={submitting}
                    >

                        {submitting ? (

                            <>
                                <span className="spinner-border
                                    spinner-border-sm" />

                                Creating account...
                            </>

                        ) : (

                            <>
                                <UserPlus size={18} />

                                Create account
                            </>

                        )}

                    </button>

                </form>


                <div className="auth-switch">

                    Already have an account?{' '}

                    <Link to="/login">
                        Sign in
                    </Link>

                </div>


                <div className="auth-security">

                    <ShieldCheck size={16} />

                    <span>Registered as an Employee</span>

                </div>

            </div>

        </div>

    );

}

export default Register;