import { useEffect, useState, useMemo } from 'react';

import { Link } from 'react-router-dom';

import {
    Users,
    UserCheck,
    UserX,
    Plus,
    Search,
    RefreshCw,
    RotateCcw,
    Eye,
    Pencil,
    Trash2,
    ArrowUpDown,
    AlertCircle,
    Inbox,
    X
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import StatCard from '../components/StatCard';

import Pagination from '../components/Pagination';

import {
    getPaginatedEmployees,
    deleteEmployee
} from '../services/employeeService';

import {
    getDashboardSummary,
    getDepartmentStats
} from '../services/dashboardService';

import '../styles/dashboard.css';
import '../styles/employees.css';


function Employees() {

    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="employee-empty-state">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading employees...</span>
                </div>
                <p>Loading employee records...</p>
            </div>
        );
    }

    return <EmployeesContent key={user ? `${user.id}-${user.role}` : 'GUEST'} user={user} />;
}

function EmployeesContent({ user }) {

    const isAdmin = user?.role === 'ADMIN';

    const canViewEmail =
        isAdmin || user?.role === 'EMPLOYEE';


    // Employee data

    const [employees, setEmployees] = useState([]);

    const [summary, setSummary] = useState(null);

    const [departments, setDepartments] = useState([]);


    // Search and filters

    const [search, setSearch] = useState('');

    const [debouncedSearch, setDebouncedSearch] =
        useState('');

    const [department, setDepartment] = useState('');

    const [status, setStatus] = useState('');


    // Sorting

    const [sortBy, setSortBy] = useState('id');

    const [direction, setDirection] = useState('desc');


    // Pagination

    const [page, setPage] = useState(0);

    const [size, setSize] = useState(10);

    const [totalPages, setTotalPages] = useState(0);

    const [totalElements, setTotalElements] =
        useState(0);


    // Loading and error states

    const [completedRequest, setCompletedRequest] = useState(null);

    const [error, setError] = useState('');

    const [overviewError, setOverviewError] =
        useState(false);

    const [refreshKey, setRefreshKey] = useState(0);


    // Delete confirmation

    const [selectedEmployee, setSelectedEmployee] =
        useState(null);

    const [deleting, setDeleting] = useState(false);


    // Reset restricted sorting when role changes

    const effectiveSortBy =
        (sortBy === 'salary' && !isAdmin) ||
        (sortBy === 'email' && !canViewEmail)
            ? 'id'
            : sortBy;


    // Debounce employee search

    useEffect(() => {

        const timer = setTimeout(() => {

            setDebouncedSearch(search.trim());

            setPage(0);

        }, 400);

        return () => clearTimeout(timer);

    }, [search]);


    // Fetch summary and departments
    useEffect(() => {
        let cancelled = false;

        Promise.all([getDashboardSummary(), getDepartmentStats()])
            .then(([summaryData, departmentData]) => {
                if (cancelled) return;
                setSummary(summaryData);
                setDepartments(departmentData);
                setOverviewError(false);
            })
            .catch(() => {
                if (cancelled) return;
                setSummary(null);
                setDepartments([]);
                setOverviewError(true);
            });

        return () => { cancelled = true; };
    }, [refreshKey]);

    // Derive loading from the current request instead of setting it in an effect.
    const requestKey = useMemo(() => ({
        page, size, sortBy: effectiveSortBy, direction,
        name: debouncedSearch || undefined, department: department || undefined,
        status: status || undefined, refreshKey
    }), [
        page, size, effectiveSortBy, direction, debouncedSearch,
        department, status, refreshKey
    ]);
    const loading = completedRequest !== requestKey;

    useEffect(() => {
        const controller = new AbortController();
        const params = {
            page,
            size,
            sortBy: effectiveSortBy,
            direction,
            name: debouncedSearch || undefined,
            department: department || undefined,
            status: status || undefined
        };

        getPaginatedEmployees(params, controller.signal)
            .then(data => {
                if (controller.signal.aborted) return;

                if (data.totalPages > 0 && page >= data.totalPages) {
                    setPage(data.totalPages - 1);
                    return;
                }
                if (data.totalPages === 0 && page !== 0) {
                    setPage(0);
                    return;
                }

                setEmployees(data.content);
                setTotalPages(data.totalPages);
                setTotalElements(data.totalElements);
                setError('');
                setCompletedRequest(requestKey);
            })
            .catch(error => {
                if (controller.signal.aborted) return;
                setEmployees([]);
                setTotalPages(0);
                setTotalElements(0);
                setError(error.response?.data?.message ||
                    'Unable to load employees. Please try again.');
                setCompletedRequest(requestKey);
            });

        return () => controller.abort();
    }, [page, size, effectiveSortBy, direction, debouncedSearch,
        department, status, refreshKey, requestKey]);


    // Reset all filters

    const handleReset = () => {

        setSearch('');

        setDebouncedSearch('');

        setDepartment('');

        setStatus('');

        setSortBy('id');

        setDirection('desc');

        setPage(0);

        setSize(10);

    };


    // Refresh employees

    const handleRefresh = () => {

        setRefreshKey(previous => previous + 1);

    };


    // Sort employees

    const handleSort = (field) => {

        if (effectiveSortBy === field) {

            setDirection(previous =>
                previous === 'asc' ? 'desc' : 'asc'
            );

        } else {

            setSortBy(field);

            setDirection('asc');

        }

        setPage(0);

    };


    // Delete employee

    const handleDelete = async () => {

        if (!selectedEmployee || !isAdmin || deleting) {

            return;

        }

        setDeleting(true);


        try {

            await deleteEmployee(selectedEmployee.id);

            toast.success('Employee deleted successfully');

            setSelectedEmployee(null);

            handleRefresh();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                'Unable to delete employee'
            );

        } finally {

            setDeleting(false);

        }

    };


    // Generate employee initials

    const getInitials = (name = '') => {

        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word.charAt(0).toUpperCase())
            .join('');

    };


    // Format salary

    const formatSalary = (salary) => {

        if (salary == null) return '—';

        return new Intl.NumberFormat('en-IN', {

            style: 'currency',

            currency: 'INR',

            maximumFractionDigits: 2

        }).format(salary);

    };


    // Format joining date

    const formatDate = (date) => {

        if (!date) return '—';

        const parsedDate = new Date(`${date}T00:00:00`);

        if (Number.isNaN(parsedDate.getTime())) return '—';

        return parsedDate.toLocaleDateString('en-IN', {

            day: '2-digit',

            month: 'short',

            year: 'numeric'

        });

    };


    // Reusable sortable table heading

    const renderSortHeader = (label, field) => (

        <button
            type="button"
            className="employee-sort-header"
            onClick={() => handleSort(field)}
            aria-label={`Sort by ${label}`}
        >

            {label}

            <ArrowUpDown
                size={13}
                className={
                    effectiveSortBy === field
                        ? 'sort-active'
                        : ''
                }
            />

            {effectiveSortBy === field && (

                <span className="sort-active">

                    {direction === 'asc' ? '↑' : '↓'}

                </span>

            )}

        </button>

    );


    return (

        <div className="employees-page">


            {/* =========================
                PAGE HEADER
            ========================= */}

            <div className="employees-header">

                <div>

                    <h1>Employee Directory</h1>

                    <p>

                        {isAdmin
                            ? 'View and manage employee records.'
                            : 'Explore employee information across the organization.'
                        }

                    </p>

                </div>


                <div className="employees-header-actions">

                    <button
                        className="dashboard-secondary-btn"
                        onClick={handleRefresh}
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


                    {isAdmin && (

                        <Link
                            to="/employees/add"
                            className="dashboard-primary-btn"
                        >

                            <Plus size={19} />

                            Add Employee

                        </Link>

                    )}

                </div>

            </div>


            {/* =========================
                EMPLOYEE STATISTICS
            ========================= */}

            <div className="employee-stats-grid">

                <StatCard
                    title="Total Employees"
                    value={summary?.totalEmployees}
                    icon={Users}
                    color="blue"
                    description="All employee records"
                />

                <StatCard
                    title="Active Employees"
                    value={summary?.activeEmployees}
                    icon={UserCheck}
                    color="green"
                    description="Currently active employees"
                />

                <StatCard
                    title="Inactive Employees"
                    value={summary?.inactiveEmployees}
                    icon={UserX}
                    color="orange"
                    description="Currently inactive employees"
                />

            </div>


            {overviewError && (

                <p className="employee-overview-error">

                    Employee statistics or department options
                    could not be loaded. Click Refresh to retry.

                </p>

            )}


            {/* =========================
                EMPLOYEE DIRECTORY PANEL
            ========================= */}

            <div className="employee-directory-panel">


                {/* Search and filters */}

                <div className="employee-filter-section">

                    <div className="employee-filter-grid">


                        {/* Search */}

                        <div className="employee-filter-field">

                            <label htmlFor="employee-search">
                                Search Employee
                            </label>

                            <div className="employee-search-box">

                                <Search size={18} />

                                <input
                                    id="employee-search"
                                    type="text"
                                    placeholder="Search by name..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                                {search && (

                                    <button
                                        type="button"
                                        aria-label="Clear search"
                                        onClick={() => {

                                            setSearch('');

                                            setDebouncedSearch('');

                                            setPage(0);

                                        }}
                                    >

                                        <X size={16} />

                                    </button>

                                )}

                            </div>

                        </div>


                        {/* Department filter */}

                        <div className="employee-filter-field">

                            <label htmlFor="department-filter">
                                Department
                            </label>

                            <select
                                id="department-filter"
                                value={department}
                                onChange={(e) => {

                                    setDepartment(e.target.value);

                                    setPage(0);

                                }}
                            >

                                <option value="">
                                    All Departments
                                </option>

                                {departments.map(item => (

                                    <option
                                        key={item.department}
                                        value={item.department}
                                    >

                                        {item.department}

                                    </option>

                                ))}

                            </select>

                        </div>


                        {/* Status filter */}

                        <div className="employee-filter-field">

                            <label htmlFor="status-filter">
                                Status
                            </label>

                            <select
                                id="status-filter"
                                value={status}
                                onChange={(e) => {

                                    setStatus(e.target.value);

                                    setPage(0);

                                }}
                            >

                                <option value="">
                                    All Statuses
                                </option>

                                <option value="ACTIVE">
                                    Active
                                </option>

                                <option value="INACTIVE">
                                    Inactive
                                </option>

                            </select>

                        </div>


                        {/* Sort filter */}

                        <div className="employee-filter-field">

                            <label htmlFor="sort-filter">
                                Sort By
                            </label>

                            <select
                                id="sort-filter"
                                value={effectiveSortBy}
                                onChange={(e) => {

                                    setSortBy(e.target.value);

                                    setPage(0);

                                }}
                            >

                                <option value="id">Employee ID</option>

                                <option value="name">Name</option>

                                <option value="department">
                                    Department
                                </option>

                                <option value="designation">
                                    Designation
                                </option>

                                <option value="joiningDate">
                                    Joining Date
                                </option>

                                <option value="status">Status</option>

                                {canViewEmail && (

                                    <option value="email">
                                        Email
                                    </option>

                                )}

                                {isAdmin && (

                                    <option value="salary">
                                        Salary
                                    </option>

                                )}

                            </select>

                        </div>

                    </div>


                    {/* Filter actions */}

                    <div className="employee-filter-actions">

                        <div className="employee-result-count">

                            {loading
                                ? 'Loading records...'
                                : error
                                    ? 'Records unavailable'
                                    : `${totalElements} employee records found`
                            }

                        </div>


                        <div className="employee-filter-buttons">

                            <button
                                className="dashboard-secondary-btn"
                                onClick={() => {

                                    setDirection(previous =>
                                        previous === 'asc'
                                            ? 'desc'
                                            : 'asc'
                                    );

                                    setPage(0);

                                }}
                            >

                                <ArrowUpDown size={15} />

                                {direction === 'asc'
                                    ? 'Ascending'
                                    : 'Descending'
                                }

                            </button>


                            <button
                                className="dashboard-secondary-btn"
                                onClick={handleReset}
                            >

                                <RotateCcw size={15} />

                                Reset Filters

                            </button>

                        </div>

                    </div>

                </div>


                {/* =========================
                    LOADING STATE
                ========================= */}

                {loading ? (

                    <div className="employee-empty-state">

                        <div
                            className="spinner-border text-primary"
                            role="status"
                        >

                            <span className="visually-hidden">
                                Loading employees...
                            </span>

                        </div>

                        <p>Loading employee records...</p>

                    </div>

                ) : error ? (


                    /* Error state */

                    <div className="employee-empty-state">

                        <AlertCircle
                            size={42}
                            color="#ef4444"
                        />

                        <h3>Unable to load employees</h3>

                        <p>{error}</p>

                        <button
                            className="dashboard-primary-btn"
                            onClick={handleRefresh}
                        >

                            Try Again

                        </button>

                    </div>

                ) : employees.length === 0 ? (


                    /* Empty state */

                    <div className="employee-empty-state">

                        <Inbox size={45} />

                        <h3>No employees found</h3>

                        <p>

                            Try changing your search or filters.

                        </p>

                        <button
                            className="dashboard-secondary-btn"
                            onClick={handleReset}
                        >

                            <RotateCcw size={16} />

                            Clear Filters

                        </button>

                    </div>

                ) : (


                    /* =========================
                        EMPLOYEE TABLE
                    ========================= */

                    <div className="employee-table-wrapper">

                        <table className="employee-table">

                            <thead>

                                <tr>

                                    <th>
                                        {renderSortHeader('ID', 'id')}
                                    </th>

                                    <th>
                                        {renderSortHeader('Employee', 'name')}
                                    </th>

                                    {canViewEmail && (

                                        <th>
                                            {renderSortHeader('Email', 'email')}
                                        </th>

                                    )}

                                    {isAdmin && <th>Phone</th>}

                                    <th>
                                        {renderSortHeader('Department', 'department')}
                                    </th>

                                    <th>
                                        {renderSortHeader('Designation', 'designation')}
                                    </th>

                                    <th>
                                        {renderSortHeader('Joining Date', 'joiningDate')}
                                    </th>

                                    {isAdmin && (

                                        <th>
                                            {renderSortHeader('Salary', 'salary')}
                                        </th>

                                    )}

                                    <th>
                                        {renderSortHeader('Status', 'status')}
                                    </th>

                                    <th>Actions</th>

                                </tr>

                            </thead>


                            <tbody>

                                {employees.map(employee => (

                                    <tr key={employee.id}>

                                        <td>#{employee.id}</td>


                                        <td>

                                            <div className="employee-name-cell">

                                                <div className="employee-avatar">

                                                    {getInitials(employee.name)}

                                                </div>

                                                <span className="employee-name">

                                                    {employee.name}

                                                </span>

                                            </div>

                                        </td>


                                        {canViewEmail && (

                                            <td>
                                                {employee.email ?? '—'}
                                            </td>

                                        )}


                                        {isAdmin && (

                                            <td>
                                                {employee.phone ?? '—'}
                                            </td>

                                        )}


                                        <td>

                                            <span className="employee-department">

                                                {employee.department}

                                            </span>

                                        </td>


                                        <td>{employee.designation}</td>


                                        <td>

                                            {formatDate(employee.joiningDate)}

                                        </td>


                                        {isAdmin && (

                                            <td className="employee-salary">

                                                {formatSalary(employee.salary)}

                                            </td>

                                        )}


                                        <td>

                                            <span className={

                                                `dashboard-status ${
                                                    employee.status === 'ACTIVE'
                                                        ? 'status-active'
                                                        : 'status-inactive'
                                                }`

                                            }>

                                                <span className="status-dot" />

                                                {employee.status === 'ACTIVE'
                                                    ? 'Active'
                                                    : 'Inactive'
                                                }

                                            </span>

                                        </td>


                                        <td>

                                            <div className="employee-row-actions">


                                                {/* View */}

                                                <Link
                                                    to={`/employees/${employee.id}`}
                                                    className="employee-action-btn action-view"
                                                    title="View employee"
                                                    aria-label={`View ${employee.name}`}
                                                >

                                                    <Eye size={17} />

                                                </Link>


                                                {isAdmin && (

                                                    <>


                                                        {/* Edit */}

                                                        <Link
                                                            to={`/employees/edit/${employee.id}`}
                                                            className="employee-action-btn action-edit"
                                                            title="Edit employee"
                                                            aria-label={`Edit ${employee.name}`}
                                                        >

                                                            <Pencil size={16} />

                                                        </Link>


                                                        {/* Delete */}

                                                        <button
                                                            type="button"
                                                            className="employee-action-btn action-delete"
                                                            title="Delete employee"
                                                            aria-label={`Delete ${employee.name}`}
                                                            onClick={() =>
                                                                setSelectedEmployee(employee)
                                                            }
                                                        >

                                                            <Trash2 size={16} />

                                                        </button>

                                                    </>

                                                )}

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}


                {/* =========================
                    PAGINATION
                ========================= */}

                {(loading || !error) && (

                    <Pagination

                        page={page}

                        size={size}

                        totalPages={totalPages}

                        totalElements={totalElements}

                        loading={loading}

                        onPageChange={setPage}

                        onSizeChange={(newSize) => {

                            setSize(newSize);

                            setPage(0);

                        }}

                    />

                )}

            </div>


            {/* =========================
                DELETE CONFIRMATION
            ========================= */}

            {selectedEmployee && isAdmin && (

                <div className="employee-modal-overlay">

                    <div
                        className="employee-delete-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                    >

                        <div className="employee-delete-icon">

                            <Trash2 size={27} />

                        </div>


                        <h3 id="delete-title">

                            Delete Employee?

                        </h3>


                        <p>

                            Are you sure you want to delete{' '}

                            <strong>

                                {selectedEmployee.name}

                            </strong>

                            ? This action cannot be undone.

                        </p>


                        <div className="employee-modal-actions">

                            <button
                                className="dashboard-secondary-btn"
                                disabled={deleting}
                                onClick={() =>
                                    setSelectedEmployee(null)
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
                                    : 'Delete Employee'
                                }

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Employees;



