import { useEffect, useState } from 'react';

import { Navigate } from 'react-router-dom';

import {
    UserRound,
    ShieldCheck,
    LockKeyhole,
    Eye,
    EyeOff,
    Save,
    RotateCcw,
    LoaderCircle,
    Info,
    AlertTriangle
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import {
    getMyProfile,
    updateMyProfile
} from '../services/userService';

import '../styles/dashboard.css';
import '../styles/users.css';
import '../styles/profile.css';


function Profile() {

    const { user, loading: authLoading } = useAuth();

    const [profile, setProfile] = useState(null);

    const [form, setForm] = useState({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState('');

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);


    // Fetch current profile

    useEffect(() => {

        if (!user?.id) return;

        let active = true;

        const fetchProfile = async () => {

            setLoading(true);
            setError('');

            try {

                const data = await getMyProfile();

                if (!active) return;

                setProfile(data);

                setForm({
                    firstname: data.firstname,
                    lastname: data.lastname,
                    username: data.username,
                    password: '',
                    confirmPassword: ''
                });

            } catch (err) {

                if (!active) return;

                setError(
                    err.response?.data?.message ||
                    'Unable to load your profile.'
                );

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        };

        fetchProfile();

        return () => {
            active = false;
        };

    }, [user?.id]);


    // Handle input changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');

    };


    // Reset form

    const resetForm = () => {

        if (!profile) return;

        setForm({
            firstname: profile.firstname,
            lastname: profile.lastname,
            username: profile.username,
            password: '',
            confirmPassword: ''
        });

        setShowPassword(false);
        setShowConfirmPassword(false);
        setError('');

    };


    // Check whether any information has changed

    const hasChanges = profile && (

        form.firstname.trim() !== profile.firstname ||

        form.lastname.trim() !== profile.lastname ||

        form.username.trim() !== profile.username ||

        form.password !== '' ||

        form.confirmPassword !== ''

    );


    // Update profile

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (saving || !hasChanges) return;

        setError('');

        const firstname = form.firstname.trim();

        const lastname = form.lastname.trim();

        const username = form.username.trim();


        // Required field validation

        if (!firstname || !lastname || !username) {

            setError('Please fill all required fields.');

            return;

        }


        // Name validation

        if (firstname.length > 50 || lastname.length > 50) {

            setError('Names cannot exceed 50 characters.');

            return;

        }


        // Username validation

        if (username.length < 4 || username.length > 50) {

            setError(
                'Username must contain 4 to 50 characters.'
            );

            return;

        }


        // Password validation

        if (form.password) {

            if (
                form.password.length < 8 ||
                !form.password.trim()
            ) {

                setError(
                    'Password must contain at least 8 characters.'
                );

                return;

            }

            if (
                new TextEncoder().encode(form.password).length > 72
            ) {

                setError(
                    'Password cannot exceed 72 UTF-8 bytes.'
                );

                return;

            }

        }


        // Confirm password validation

        if (form.password !== form.confirmPassword) {

            setError('Passwords do not match.');

            return;

        }


        // Prepare request body

        const userData = {
            firstname,
            lastname,
            username
        };

        if (form.password) {

            userData.password = form.password;

        }


        setSaving(true);

        try {

            await updateMyProfile(userData);

            // Backend has already invalidated the session.
            // Store only a temporary success message.

            sessionStorage.setItem(
                'profileUpdateMessage',
                'Profile updated successfully. Please sign in again.'
            );

            // Reload application to reset AuthContext.

            window.location.replace('/login');

        } catch (err) {

            const message = err.response?.data?.message;

            const errorMessage =
                typeof message === 'string'
                    ? message
                    : 'Unable to update profile. Check your details.';

            setError(errorMessage);

            toast.error(errorMessage);

            setSaving(false);

        }

    };


    // Authentication loading

    if (authLoading) {

        return (

            <div className="user-state">

                <LoaderCircle
                    size={32}
                    className="dashboard-spin"
                />

                <p>Checking authentication...</p>

            </div>

        );

    }


    // Guest access restriction

    if (!user) {

        return <Navigate to="/login" replace />;

    }


    // Profile loading

    if (loading) {

        return (

            <div className="user-state">

                <LoaderCircle
                    size={32}
                    className="dashboard-spin"
                />

                <p>Loading your profile...</p>

            </div>

        );

    }


    // Error state

    if (!profile) {

        return (

            <div className="user-state">

                <AlertTriangle size={40} />

                <h3>Unable to load profile</h3>

                <p>{error}</p>

                <button
                    className="dashboard-secondary-btn"
                    onClick={() => window.location.reload()}
                >
                    Try Again
                </button>

            </div>

        );

    }


    // Generate avatar initials

    const initials = (

        (profile.firstname?.charAt(0) || '') +

        (profile.lastname?.charAt(0) || '')

    ).toUpperCase();


    const isAdmin = profile.role === 'ADMIN';


    return (

        <div className="profile-page">

            {/* Page Header */}

            <div className="users-header">

                <div>

                    <h1>My Profile</h1>

                    <p>
                        View and manage your personal
                        account information.
                    </p>

                </div>

            </div>


            {/* Profile Overview */}

            <div className="profile-overview">

                <div className="profile-avatar">

                    {initials}

                </div>


                <div className="profile-identity">

                    <h2>

                        {profile.firstname}{' '}
                        {profile.lastname}

                    </h2>

                    <p>@{profile.username}</p>

                    <span
                        className={
                            `user-role-badge ${
                                isAdmin
                                    ? 'role-admin'
                                    : 'role-employee'
                            }`
                        }
                    >

                        {isAdmin
                            ? <ShieldCheck size={15} />
                            : <UserRound size={15} />}

                        {isAdmin
                            ? 'Administrator'
                            : 'Employee'}

                    </span>

                </div>


                <div className="profile-account-id">

                    <span>Account ID</span>

                    <strong>#{profile.id}</strong>

                </div>

            </div>


            {/* Profile Form */}

            <div className="profile-form-card">

                <form onSubmit={handleSubmit}>

                    <fieldset
                        disabled={saving}
                        className="profile-fieldset"
                    >

                        {/* Personal Information */}

                        <div className="user-edit-card-header">

                            <div className="user-stat-icon blue">

                                <UserRound size={24} />

                            </div>

                            <div>

                                <h2>Personal Information</h2>

                                <p>Update your account details.</p>

                            </div>

                        </div>


                        {/* Error Message */}

                        {error && (

                            <div
                                className="user-form-error"
                                role="alert"
                            >

                                {error}

                            </div>

                        )}


                        <div className="user-form-grid">

                            {/* First Name */}

                            <div className="user-form-field">

                                <label htmlFor="firstname">
                                    First Name *
                                </label>

                                <input
                                    id="firstname"
                                    name="firstname"
                                    value={form.firstname}
                                    onChange={handleChange}
                                    maxLength={50}
                                    required
                                />

                            </div>


                            {/* Last Name */}

                            <div className="user-form-field">

                                <label htmlFor="lastname">
                                    Last Name *
                                </label>

                                <input
                                    id="lastname"
                                    name="lastname"
                                    value={form.lastname}
                                    onChange={handleChange}
                                    maxLength={50}
                                    required
                                />

                            </div>


                            {/* Username */}

                            <div className="user-form-field">

                                <label htmlFor="username">
                                    Username *
                                </label>

                                <input
                                    id="username"
                                    name="username"
                                    value={form.username}
                                    onChange={handleChange}
                                    minLength={4}
                                    maxLength={50}
                                    autoComplete="username"
                                    required
                                />

                            </div>


                            {/* Account Role */}

                            <div className="user-form-field">

                                <label>Account Role</label>

                                <div className="user-readonly-role">

                                    <ShieldCheck size={17} />

                                    {profile.role}

                                </div>

                                <small>
                                    Your account role cannot be changed.
                                </small>

                            </div>

                        </div>


                        <div className="user-form-divider" />


                        {/* Password Section */}

                        <div className="user-edit-card-header">

                            <div className="user-stat-icon purple">

                                <LockKeyhole size={24} />

                            </div>

                            <div>

                                <h2>Change Password</h2>

                                <p>
                                    Leave both fields empty to keep
                                    your existing password.
                                </p>

                            </div>

                        </div>


                        <div className="user-form-grid">

                            {/* New Password */}

                            <div className="user-form-field">

                                <label htmlFor="password">
                                    New Password
                                </label>

                                <div className="user-password-input">

                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? 'text'
                                                : 'password'
                                        }
                                        value={form.password}
                                        onChange={handleChange}
                                        placeholder="Minimum 8 characters"
                                        autoComplete="new-password"
                                    />

                                    <button
                                        type="button"
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                        onClick={() =>
                                            setShowPassword(
                                                previous => !previous
                                            )
                                        }
                                    >

                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />}

                                    </button>

                                </div>

                            </div>


                            {/* Confirm Password */}

                            <div className="user-form-field">

                                <label htmlFor="confirmPassword">
                                    Confirm Password
                                </label>

                                <div className="user-password-input">

                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type={
                                            showConfirmPassword
                                                ? 'text'
                                                : 'password'
                                        }
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm new password"
                                        autoComplete="new-password"
                                    />

                                    <button
                                        type="button"
                                        aria-label={
                                            showConfirmPassword
                                                ? 'Hide confirm password'
                                                : 'Show confirm password'
                                        }
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                previous => !previous
                                            )
                                        }
                                    >

                                        {showConfirmPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />}

                                    </button>

                                </div>

                            </div>

                        </div>


                        {/* Security Information */}

                        <div className="profile-security-note">

                            <Info size={20} />

                            <div>

                                <strong>Security Notice</strong>

                                <p>
                                    After saving your profile,
                                    you will be signed out and
                                    required to sign in again.
                                </p>

                            </div>

                        </div>


                        {/* Form Actions */}

                        <div className="user-form-actions">

                            <button
                                type="button"
                                className="dashboard-secondary-btn"
                                disabled={!hasChanges || saving}
                                onClick={resetForm}
                            >

                                <RotateCcw size={17} />

                                Reset Changes

                            </button>


                            <button
                                type="submit"
                                className="dashboard-primary-btn"
                                disabled={!hasChanges || saving}
                            >

                                {saving
                                    ? <LoaderCircle
                                        size={17}
                                        className="dashboard-spin"
                                      />
                                    : <Save size={17} />}

                                {saving
                                    ? 'Saving...'
                                    : 'Save Changes'}

                            </button>

                        </div>

                    </fieldset>

                </form>

            </div>

        </div>

    );

}

export default Profile;