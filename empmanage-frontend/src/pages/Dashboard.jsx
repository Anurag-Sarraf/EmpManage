import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import {
    Users,
    UserCheck,
    UserX,
    Building2,
    ShieldCheck,
    UserRound,
    RefreshCw,
    Plus,
    ArrowRight,
    AlertCircle,
    Inbox
} from 'lucide-react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import { useTheme } from '../hooks/useTheme';

import StatCard from '../components/StatCard';

import {
    getDashboardSummary,
    getDepartmentStats,
    getEmployeeStatusStats,
    getRecentEmployees
} from '../services/dashboardService';

import '../styles/dashboard.css';


// Fetch data without modifying React state.
async function loadDashboardData() {
    return Promise.all([
        getDashboardSummary(),
        getDepartmentStats(),
        getEmployeeStatusStats(),
        getRecentEmployees()
    ]);
}

function Dashboard() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading dashboard...</span>
                </div>
                <p>Loading dashboard...</p>
            </div>
        );
    }

    const accountKey = user ? `${user.id}-${user.role}` : 'GUEST';

    return <DashboardContent key={accountKey} user={user} />;
}

function DashboardContent({ user }) {

    const { theme } = useTheme();

    const isAdmin = user?.role === 'ADMIN';

    const isDark = theme === 'dark';


    // Dashboard states

    const [summary, setSummary] = useState(null);

    const [departments, setDepartments] = useState([]);

    const [statusData, setStatusData] = useState([]);

    const [recentEmployees, setRecentEmployees] =
        useState([]);

    const [loading, setLoading] = useState(true);

    const [refreshing, setRefreshing] = useState(false);

    const [error, setError] = useState('');


    // Load dashboard on component mount
    useEffect(() => {
        const controller = new AbortController();

        loadDashboardData()
            .then(([summary, departments, status, recent]) => {
                if (controller.signal.aborted) return;
                setSummary(summary);
                setDepartments(departments);
                setStatusData(status);
                setRecentEmployees(recent);
                setError('');
            })
            .catch(error => {
                if (controller.signal.aborted) return;
                setError(error.response?.data?.message ||
                    'Unable to load dashboard. Please try again.');
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, []);

    // Refresh dashboard
    const handleRefresh = async () => {
        if (refreshing) return;
        setRefreshing(true);
        try {
            const [summary, departments, status, recent] =
                await loadDashboardData();
            setSummary(summary);
            setDepartments(departments);
            setStatusData(status);
            setRecentEmployees(recent);
            setError('');
            toast.success('Dashboard refreshed successfully');
        } catch (error) {
            setError(error.response?.data?.message ||
                'Unable to load dashboard. Please try again.');
        } finally {
            setRefreshing(false);
        }
    };


    // Calculate percentages

    const totalEmployees = summary?.totalEmployees ?? 0;

    const activePercentage = totalEmployees > 0

        ? (
            (summary.activeEmployees / totalEmployees) * 100
        ).toFixed(1)

        : '0';


    const inactivePercentage = totalEmployees > 0

        ? (
            (summary.inactiveEmployees / totalEmployees) * 100
        ).toFixed(1)

        : '0';


    // Prepare status chart data

    const chartStatusData = statusData.map(item => ({

        name: item.status,

        value: Number(
            item.employeeCount ?? item.count ?? 0
        )

    }));


    // Chart theme configuration

    const chartTextColor = isDark ? '#94a3b8' : '#64748b';

    const chartGridColor = isDark ? '#334155' : '#e2e8f0';

    const tooltipStyle = {

        backgroundColor: isDark ? '#1e293b' : '#ffffff',

        border: `1px solid ${chartGridColor}`,

        borderRadius: '10px',

        color: isDark ? '#f1f5f9' : '#1e293b'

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


    // Loading state

    if (loading) {

        return (

            <div className="dashboard-loading">

                <div className="spinner-border text-primary"
                    role="status">

                    <span className="visually-hidden">
                        Loading dashboard...
                    </span>

                </div>

                <p>Loading dashboard...</p>

            </div>

        );

    }


    // Error state

    if (error) {

        return (

            <div className="dashboard-error">

                <AlertCircle size={44} />

                <h3>Unable to load dashboard</h3>

                <p>{error}</p>

                <button
                    className="dashboard-primary-btn"
                    onClick={handleRefresh}
                    disabled={refreshing}
                >

                    <RefreshCw
                        size={17}
                        className={refreshing ? 'dashboard-spin' : ''}
                    />

                    {refreshing ? 'Retrying...' : 'Try again'}

                </button>

            </div>

        );

    }


    return (

        <div className="dashboard-page">


            {/* =========================
                DASHBOARD HEADER
            ========================= */}

            <div className="dashboard-header">

                <div>

                    <h1>Dashboard</h1>

                    <p>

                        {user

                            ? `Welcome back, ${user.firstname} ${user.lastname}`

                            : 'Welcome to EmpManage. Explore employee information.'

                        }

                    </p>

                </div>


                <div className="dashboard-actions">

                    <button
                        className="dashboard-secondary-btn"
                        onClick={handleRefresh}
                        disabled={refreshing}
                    >

                        <RefreshCw
                            size={17}
                            className={refreshing ? 'dashboard-spin' : ''}
                        />

                        {refreshing ? 'Refreshing...' : 'Refresh'}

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

            <div className="dashboard-section-title">

                <h2>Employee Overview</h2>

                <p>Key employee statistics across the organization.</p>

            </div>


            <div className="dashboard-stats-grid">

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

                    description={`${activePercentage}% of total employees`}

                />


                <StatCard

                    title="Inactive Employees"

                    value={summary?.inactiveEmployees}

                    icon={UserX}

                    color="orange"

                    description={`${inactivePercentage}% of total employees`}

                />


                <StatCard

                    title="Total Departments"

                    value={summary?.totalDepartments}

                    icon={Building2}

                    color="purple"

                    description="Across the organization"

                />

            </div>


            {/* =========================
                DASHBOARD CHARTS
            ========================= */}

            <div className="dashboard-charts-grid">


                {/* Department Bar Chart */}

                <div className="dashboard-panel">

                    <div className="dashboard-panel-header">

                        <h3>Department Distribution</h3>

                        <p>Number of employees in each department</p>

                    </div>


                    {departments.length > 0 ? (

                        <div className="dashboard-chart">

                            <ResponsiveContainer
                                width="100%"
                                height="100%"
                            >

                                <BarChart
                                    data={departments}
                                    margin={{
                                        top: 10,
                                        right: 10,
                                        left: -15,
                                        bottom: 25
                                    }}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke={chartGridColor}
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="department"
                                        tick={{
                                            fill: chartTextColor,
                                            fontSize: 12
                                        }}
                                        axisLine={false}
                                        tickLine={false}
                                        interval={0}
                                        angle={-20}
                                        textAnchor="end"
                                        height={55}
                                    />

                                    <YAxis
                                        allowDecimals={false}
                                        tick={{
                                            fill: chartTextColor,
                                            fontSize: 12
                                        }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <Tooltip
                                        contentStyle={tooltipStyle}
                                        labelStyle={{
                                            color: chartTextColor
                                        }}
                                        itemStyle={{
                                            color: '#3b82f6'
                                        }}
                                        cursor={{
                                            fill: 'rgba(59, 130, 246, 0.08)'
                                        }}
                                    />

                                    <Bar
                                        dataKey="employeeCount"
                                        name="Employees"
                                        fill="#3b82f6"
                                        radius={[6, 6, 0, 0]}
                                        maxBarSize={55}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="dashboard-empty">

                            <Inbox size={35} />

                            <p>No department data available.</p>

                        </div>

                    )}

                </div>


                {/* Employee Status Donut Chart */}

                <div className="dashboard-panel">

                    <div className="dashboard-panel-header">

                        <h3>Employee Status</h3>

                        <p>Active and inactive employee distribution</p>

                    </div>


                    {chartStatusData.some(item => item.value > 0) ? (

                        <div className="dashboard-chart">

                            <ResponsiveContainer
                                width="100%"
                                height="100%"
                            >

                                <PieChart>

                                    <Pie
                                        data={chartStatusData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="45%"
                                        innerRadius="48%"
                                        outerRadius="72%"
                                        paddingAngle={2}
                                        stroke="none"
                                    >

                                        {chartStatusData.map(
                                            (entry, index) => (

                                                <Cell

                                                    key={`${entry.name}-${index}`}

                                                    fill={
                                                        entry.name === 'ACTIVE'

                                                            ? '#22c55e'

                                                            : '#f97316'
                                                    }

                                                />

                                            )
                                        )}

                                    </Pie>

                                    <Tooltip
                                        contentStyle={tooltipStyle}
                                        itemStyle={{
                                            color: isDark
                                                ? '#f1f5f9'
                                                : '#1e293b'
                                        }}
                                    />

                                    <Legend
                                        iconType="circle"
                                        iconSize={9}
                                        formatter={(value) => (

                                            <span style={{
                                                color: chartTextColor,
                                                fontSize: '13px'
                                            }}>

                                                {value === 'ACTIVE'

                                                    ? 'Active'

                                                    : 'Inactive'}

                                            </span>

                                        )}
                                    />

                                    <text
                                        x="50%"
                                        y="43%"
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        fill={isDark
                                            ? '#f1f5f9'
                                            : '#1e293b'}
                                        fontSize={28}
                                        fontWeight={700}
                                    >

                                        {totalEmployees}

                                    </text>

                                    <text
                                        x="50%"
                                        y="51%"
                                        textAnchor="middle"
                                        fill={chartTextColor}
                                        fontSize={12}
                                    >

                                        Employees

                                    </text>

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="dashboard-empty">

                            <Inbox size={35} />

                            <p>No employee status data available.</p>

                        </div>

                    )}

                </div>

            </div>


            {/* =========================
                ADMIN USER STATISTICS
            ========================= */}

            {isAdmin && summary?.totalUsers != null && (

                <>

                    <div className="dashboard-section-title">

                        <h2>User Account Overview</h2>

                        <p>Registered accounts and access roles.</p>

                    </div>


                    <div className="dashboard-user-grid">

                        <StatCard

                            title="Total Registered Users"

                            value={summary.totalUsers}

                            icon={Users}

                            color="blue"

                            description="All registered accounts"

                        />


                        <StatCard

                            title="Administrators"

                            value={summary.totalAdmins}

                            icon={ShieldCheck}

                            color="purple"

                            description="Administrator accounts"

                        />


                        <StatCard

                            title="Employee Accounts"

                            value={summary.totalEmployeeUsers}

                            icon={UserRound}

                            color="green"

                            description="Registered employee users"

                        />

                    </div>

                </>

            )}


            {/* =========================
                RECENT EMPLOYEES
            ========================= */}

            <div className="dashboard-panel recent-employees-panel">

                <div className="dashboard-table-header">

                    <div className="dashboard-panel-header">

                        <h3>Recent Employees</h3>

                        <p>Recently added employee records</p>

                    </div>


                    <Link
                        to="/employees"
                        className="dashboard-view-all"
                    >

                        View All

                        <ArrowRight size={16} />

                    </Link>

                </div>


                {recentEmployees.length > 0 ? (

                    <div className="dashboard-table-responsive">

                        <table className="dashboard-table">

                            <thead>

                                <tr>

                                    <th>Employee</th>

                                    <th>Department</th>

                                    <th>Designation</th>

                                    <th>Joining Date</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {recentEmployees.map(employee => (

                                    <tr key={employee.id}>

                                        <td>

                                            <div className="dashboard-employee">

                                                <div className="dashboard-avatar">

                                                    {getInitials(employee.name)}

                                                </div>

                                                <div>

                                                    <div className="dashboard-employee-name">

                                                        {employee.name}

                                                    </div>

                                                    <div className="dashboard-employee-id">

                                                        ID: {employee.id}

                                                    </div>

                                                </div>

                                            </div>

                                        </td>

                                        <td>{employee.department}</td>

                                        <td>{employee.designation}</td>

                                        <td>

                                            {formatDate(employee.joiningDate)}

                                        </td>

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

                                                    : 'Inactive'}

                                            </span>

                                        </td>

                                        <td>

                                            <Link
                                                to={`/employees/${employee.id}`}
                                                className="dashboard-details-link"
                                            >

                                                View

                                            </Link>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <div className="dashboard-empty">

                        <Inbox size={40} />

                        <h4>No employees found</h4>

                        <p>Employee records will appear here.</p>

                    </div>

                )}

            </div>

        </div>

    );

}

export default Dashboard;