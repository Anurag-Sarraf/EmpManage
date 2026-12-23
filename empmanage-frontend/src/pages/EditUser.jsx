import { useEffect, useState } from 'react';

import {
    Link,
    Navigate,
    useNavigate,
    useParams
} from 'react-router-dom';

import {
    ArrowLeft,
    Save,
    UserRound,
    Eye,
    EyeOff,
    LoaderCircle,
    ShieldCheck
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import {
    getUserById,
    updateUser
} from '../services/userService';

import '../styles/dashboard.css';
import '../styles/users.css';


function EditUser() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { user, loading: authLoading } = useAuth();

    const isAdmin = user?.role === 'ADMIN';

    const [form, setForm] = useState({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const [role, setRole] = useState('');

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState('');

    const [showPassword, setShowPassword] = useState(false);


    // Fetch existing user

    useEffect(() => {

        if (!isAdmin || String(user?.id) === id) {
            return;
        }

        let active = true;

        const fetchUser = async () => {

            setLoading(true);
            setError('');

            try {

                const data = await getUserById(id);

                if (!active) return;

                setForm({
                    firstname: data.firstname,
                    lastname: data.lastname,
                    username: data.username,
                    password: '',
                    confirmPassword: ''
                });

                setRole(data.role);

            } catch (err) {

                if (!active) return;

                setError(
                    err.response?.data?.message ||
                    'Unable to retrieve user details.'
                );

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        };

        fetchUser();

        return () => {
            active = false;
        };

    }, [id, isAdmin, user?.id]);


    // Handle input changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));

    };


    // Update user

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (saving) return;

        setError('');

        const firstname = form.firstname.trim();

        const lastname = form.lastname.trim();

        const username = form.username.trim();


        // Form validation

        if (!firstname || !lastname || !username) {

            setError('Please fill all required fields.');

            return;

        }

        if (firstname.length > 50 || lastname.length > 50) {

            setError('Names cannot exceed 50 characters.');

            return;

        }

        if (username.length < 4 || username.length > 50) {

            setError(
                'Username must contain 4 to 50 characters.'
            );

            return;

        }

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

                setError('Password cannot exceed 72 UTF-8 bytes.');

                return;

            }

        }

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

            await updateUser(id, userData);

            toast.success('User updated successfully.');

            navigate('/users');

        } catch (err) {

            const message = err.response?.data?.message;

            setError(
                typeof message === 'string'
                    ? message
                    : 'Unable to update user. Check your details.'
            );

        } finally {

            setSaving(false);

        }

    };


    // Access checks

    if (authLoading) {

        return (
            <div className="user-state">
                <LoaderCircle
                    size={30}
                    className="dashboard-spin"
                />
                <p>Checking access...</p>
            </div>
        );

    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/access-denied" replace />;
    }

    if (String(user.id) === id) {
        return <Navigate to="/profile" replace />;
    }


    if (loading) {

        return (

            <div className="user-state">

                <LoaderCircle
                    size={32}
                    className="dashboard-spin"
                />

                <p>Loading user details...</p>

            </div>

        );

    }


    return (

        <div className="user-edit-page">

            <Link
                to="/users"
                className="user-back-link"
            >

                <ArrowLeft size={18} />

                Back to Users

            </Link>


            <div className="users-header">

                <div>

                    <h1>Edit User</h1>

                    <p>
                        Update registered user account information.
                    </p>

                </div>

            </div>


            <div className="user-edit-card">

                <div className="user-edit-card-header">

                    <div className="user-stat-icon blue">

                        <UserRound size={25} />

                    </div>

                    <div>

                        <h2>Account Information</h2>

                        <p>User ID: #{id}</p>

                    </div>

                </div>


                {error && (

                    <div className="user-form-error" role="alert">

                        {error}

                    </div>

                )}


                {!role ? (

                    <Link
                        to="/users"
                        className="dashboard-secondary-btn"
                    >
                        Return to Users
                    </Link>

                ) : (

                    <form onSubmit={handleSubmit}>

                        <div className="user-form-grid">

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
                                    required
                                />

                            </div>


                            <div className="user-form-field">

                                <label>Account Role</label>

                                <div className="user-readonly-role">

                                    <ShieldCheck size={17} />

                                    {role}

                                </div>

                                <small>
                                    Account role cannot be modified.
                                </small>

                            </div>

                        </div>


                        <div className="user-form-divider" />


                        <div className="user-password-heading">

                            <h3>Change Password</h3>

                            <p>
                                Leave both fields empty to keep
                                the existing password.
                            </p>

                        </div>


                        <div className="user-form-grid">

                            <div className="user-form-field">

                                <label htmlFor="password">
                                    New Password
                                </label>

                                <div className="user-password-input">

                                    <input
                                        id="password"
                                        type={
                                            showPassword
                                                ? 'text'
                                                : 'password'
                                        }
                                        name="password"
                                        placeholder="Minimum 8 characters"
                                        value={form.password}
                                        onChange={handleChange}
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
                                            setShowPassword(!showPassword)
                                        }
                                    >

                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />}

                                    </button>

                                </div>

                            </div>


                            <div className="user-form-field">

                                <label htmlFor="confirmPassword">
                                    Confirm Password
                                </label>

                                <input
                                    id="confirmPassword"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    name="confirmPassword"
                                    placeholder="Confirm new password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />

                            </div>

                        </div>


                        <div className="user-form-actions">

                            <button
                                type="button"
                                className="dashboard-secondary-btn"
                                disabled={saving}
                                onClick={() => navigate('/users')}
                            >
                                Cancel
                            </button>


                            <button
                                type="submit"
                                className="dashboard-primary-btn"
                                disabled={saving}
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

                    </form>

                )}

            </div>

        </div>

    );

}

export default EditUser;