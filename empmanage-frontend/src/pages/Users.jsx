import { useEffect, useMemo, useState } from 'react';

import { Link, Navigate } from 'react-router-dom';

import {
    Users as UsersIcon,
    UserRound,
    ShieldCheck,
    Search,
    RefreshCw,
    Pencil,
    Trash2,
    ArrowUpDown,
    AlertTriangle,
    LoaderCircle
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import {
    getAllUsers,
    deleteUser
} from '../services/userService';

import '../styles/dashboard.css';
import '../styles/employees.css';
import '../styles/users.css';


function Users() {

    const { user, loading: authLoading } = useAuth();

    const isAdmin = user?.role === 'ADMIN';

    // Authentication and role checks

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


    return <UsersContent key={user.id} user={user} />;
}

function UsersContent({ user }) {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const [search, setSearch] = useState('');

    const [role, setRole] = useState('');

    const [sortBy, setSortBy] = useState('id');

    const [direction, setDirection] = useState('asc');

    const [selectedUser, setSelectedUser] = useState(null);

    const [deleting, setDeleting] = useState(false);


    // Fetch users from backend

    const fetchUsers = async () => {

        setLoading(true);
        setError('');

        try {

            const data = await getAllUsers();

            setUsers(data);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Unable to load registered users.'
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {
        let cancelled = false;

        getAllUsers()
            .then(data => {
                if (cancelled) return;
                setUsers(data);
                setError('');
            })
            .catch(err => {
                if (cancelled) return;
                setError(
                    err.response?.data?.message ||
                    'Unable to load registered users.'
                );
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => { cancelled = true; };
    }, []);


    // User statistics

    const totalUsers = users.length;

    const totalAdmins = users.filter(
        item => item.role === 'ADMIN'
    ).length;

    const totalEmployees = users.filter(
        item => item.role === 'EMPLOYEE'
    ).length;


    // Search, filter and sort users

    const filteredUsers = useMemo(() => {

        const keyword = search.trim().toLowerCase();

        const result = users.filter(item => {

            const fullName =
                `${item.firstname} ${item.lastname}`
                    .toLowerCase();

            const username =
                item.username.toLowerCase();

            const matchesSearch =
                fullName.includes(keyword) ||
                username.includes(keyword);

            const matchesRole =
                !role || item.role === role;

            return matchesSearch && matchesRole;

        });

        return result.sort((a, b) => {

            let comparison;

            if (sortBy === 'id') {

                comparison = a.id - b.id;

            } else {

                comparison = String(a[sortBy] ?? '')
                    .localeCompare(
                        String(b[sortBy] ?? ''),
                        undefined,
                        { sensitivity: 'base' }
                    );

            }

            return direction === 'asc'
                ? comparison
                : -comparison;

        });

    }, [users, search, role, sortBy, direction]);


    // Reset filters

    const resetFilters = () => {

        setSearch('');
        setRole('');
        setSortBy('id');
        setDirection('asc');

    };


    // Delete selected user

    const handleDelete = async () => {

        if (!selectedUser || deleting) return;

        // Prevent deleting own account from this page

        if (selectedUser.id === user.id) {

            toast.error(
                'You cannot delete your own account here.'
            );

            return;

        }

        setDeleting(true);

        try {

            await deleteUser(selectedUser.id);

            toast.success('User deleted successfully.');

            setSelectedUser(null);

            await fetchUsers();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                'Unable to delete user.'
            );

        } finally {

            setDeleting(false);

        }

    };


    // Generate avatar initials

    const getInitials = (item) => {

        return (
            (item.firstname?.charAt(0) || '') +
            (item.lastname?.charAt(0) || '')
        ).toUpperCase();

    };


    return (

        <div className="users-page">

            {/* Page Header */}

            <div className="users-header">

                <div>

                    <h1>User Management</h1>

                    <p>
                        Manage registered user accounts
                        and application access.
                    </p>

                </div>

                <button
                    className="dashboard-secondary-btn"
                    onClick={fetchUsers}
                    disabled={loading || deleting}
                >

                    <RefreshCw
                        size={17}
                        className={
                            loading ? 'dashboard-spin' : ''
                        }
                    />

                    Refresh

                </button>

            </div>


            {/* Statistics Cards */}

            <div className="user-stats-grid">

                <div className="user-stat-card">

                    <div className="user-stat-icon blue">
                        <UsersIcon size={24} />
                    </div>

                    <span>Total Users</span>

                    <h2>{loading || error ? '—' : totalUsers}</h2>

                    <p>All registered accounts</p>

                </div>


                <div className="user-stat-card">

                    <div className="user-stat-icon purple">
                        <ShieldCheck size={24} />
                    </div>

                    <span>Administrators</span>

                    <h2>{loading || error ? '—' : totalAdmins}</h2>

                    <p>Accounts with administrative access</p>

                </div>


                <div className="user-stat-card">

                    <div className="user-stat-icon green">
                        <UserRound size={24} />
                    </div>

                    <span>Employee Accounts</span>

                    <h2>{loading || error ? '—' : totalEmployees}</h2>

                    <p>Registered employee users</p>

                </div>

            </div>


            {/* User Management Panel */}

            <div className="employee-directory-panel">

                <div className="employee-filter-section">

                    <div className="user-filter-grid">

                        {/* Search */}

                        <div className="employee-filter-field">

                            <label htmlFor="user-search">
                                Search User
                            </label>

                            <div className="employee-search-box">

                                <Search size={19} />

                                <input
                                    id="user-search"
                                    type="text"
                                    placeholder="Search by name or username..."
                                    value={search}
                                    onChange={e =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* Role Filter */}

                        <div className="employee-filter-field">

                            <label htmlFor="user-role">
                                Role
                            </label>

                            <select
                                id="user-role"
                                value={role}
                                onChange={e =>
                                    setRole(e.target.value)
                                }
                            >

                                <option value="">
                                    All Roles
                                </option>

                                <option value="ADMIN">
                                    Administrator
                                </option>

                                <option value="EMPLOYEE">
                                    Employee
                                </option>

                            </select>

                        </div>


                        {/* Sorting */}

                        <div className="employee-filter-field">

                            <label htmlFor="user-sort">
                                Sort By
                            </label>

                            <select
                                id="user-sort"
                                value={sortBy}
                                onChange={e =>
                                    setSortBy(e.target.value)
                                }
                            >

                                <option value="id">
                                    User ID
                                </option>

                                <option value="firstname">
                                    First Name
                                </option>

                                <option value="lastname">
                                    Last Name
                                </option>

                                <option value="username">
                                    Username
                                </option>

                                <option value="role">
                                    Role
                                </option>

                            </select>

                        </div>

                    </div>


                    <div className="employee-filter-actions">

                        <span className="employee-result-count">

                            {loading || error
                                ? '—'
                                : `${filteredUsers.length} user records found`}

                        </span>


                        <div className="employee-filter-buttons">

                            <button
                                className="dashboard-secondary-btn"
                                onClick={() =>
                                    setDirection(previous =>
                                        previous === 'asc'
                                            ? 'desc'
                                            : 'asc'
                                    )
                                }
                            >

                                <ArrowUpDown size={16} />

                                {direction === 'asc'
                                    ? 'Ascending'
                                    : 'Descending'}

                            </button>


                            <button
                                className="dashboard-secondary-btn"
                                onClick={resetFilters}
                            >

                                <RefreshCw size={16} />

                                Reset Filters

                            </button>

                        </div>

                    </div>

                </div>


                {/* Loading State */}

                {loading ? (

                    <div className="user-state">

                        <LoaderCircle
                            size={32}
                            className="dashboard-spin"
                        />

                        <p>Loading registered users...</p>

                    </div>

                ) : error ? (

                    /* Error State */

                    <div className="user-state">

                        <AlertTriangle size={36} />

                        <h3>Unable to load users</h3>

                        <p>{error}</p>

                        <button
                            className="dashboard-primary-btn"
                            onClick={fetchUsers}
                        >
                            Try Again
                        </button>

                    </div>

                ) : filteredUsers.length === 0 ? (

                    /* Empty State */

                    <div className="user-state">

                        <UsersIcon size={42} />

                        <h3>No users found</h3>

                        <p>Try changing your search or filters.</p>

                        <button
                            className="dashboard-secondary-btn"
                            onClick={resetFilters}
                        >
                            Reset Filters
                        </button>

                    </div>

                ) : (

                    /* Users Table */

                    <div className="employee-table-wrapper">

                        <table className="employee-table user-table">

                            <thead>

                                <tr>

                                    <th>ID</th>

                                    <th>User</th>

                                    <th>Username</th>

                                    <th>Role</th>

                                    <th>Actions</th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredUsers.map(item => (

                                    <tr key={item.id}>

                                        <td>#{item.id}</td>


                                        <td>

                                            <div className="employee-name-cell">

                                                <div className="employee-avatar">

                                                    {getInitials(item)}

                                                </div>

                                                <div>

                                                    <div className="employee-name">

                                                        {item.firstname}{' '}
                                                        {item.lastname}

                                                    </div>

                                                    {item.id === user.id && (

                                                        <span className="user-current-label">
                                                            Your account
                                                        </span>

                                                    )}

                                                </div>

                                            </div>

                                        </td>


                                        <td>@{item.username}</td>


                                        <td>

                                            <span
                                                className={
                                                    `user-role-badge ${
                                                        item.role === 'ADMIN'
                                                            ? 'role-admin'
                                                            : 'role-employee'
                                                    }`
                                                }
                                            >

                                                {item.role === 'ADMIN'
                                                    ? <ShieldCheck size={14} />
                                                    : <UserRound size={14} />}

                                                {item.role}

                                            </span>

                                        </td>


                                        <td>

                                            <div className="employee-row-actions">

                                                <Link
                                                    to={
                                                        item.id === user.id
                                                            ? '/profile'
                                                            : `/users/edit/${item.id}`
                                                    }
                                                    className="employee-action-btn action-edit"
                                                    title="Edit user"
                                                    aria-label="Edit user"
                                                >

                                                    <Pencil size={16} />

                                                </Link>


                                                <button
                                                    className="employee-action-btn action-delete"
                                                    title={
                                                        item.id === user.id
                                                            ? 'Cannot delete your own account'
                                                            : 'Delete user'
                                                    }
                                                    aria-label="Delete user"
                                                    disabled={item.id === user.id}
                                                    onClick={() =>
                                                        setSelectedUser(item)
                                                    }
                                                >

                                                    <Trash2 size={16} />

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}


                {!loading && !error && (

                    <div className="user-table-footer">

                        Showing {filteredUsers.length} of{' '}
                        {totalUsers} registered users

                    </div>

                )}

            </div>


            {/* Delete Confirmation Modal */}

            {selectedUser && (

                <div className="employee-modal-overlay">

                    <div
                        className="employee-delete-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-user-title"
                    >

                        <div className="employee-delete-icon">

                            <Trash2 size={28} />

                        </div>

                        <h3 id="delete-user-title">
                            Delete User?
                        </h3>

                        <p>

                            Are you sure you want to delete{' '}

                            <strong>
                                {selectedUser.firstname}{' '}
                                {selectedUser.lastname}
                            </strong>?

                            This action cannot be undone.

                        </p>

                        <div className="employee-modal-actions">

                            <button
                                className="dashboard-secondary-btn"
                                disabled={deleting}
                                onClick={() =>
                                    setSelectedUser(null)
                                }
                            >
                                Cancel
                            </button>


                            <button
                                className="employee-danger-btn"
                                disabled={deleting}
                                onClick={handleDelete}
                            >

                                {deleting
                                    ? 'Deleting...'
                                    : 'Delete User'}

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Users;