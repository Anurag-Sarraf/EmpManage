import { useEffect, useState } from 'react';

import { Link, useParams } from 'react-router-dom';

import {
    ArrowLeft,
    Pencil,
    UserRound,
    BriefcaseBusiness,
    Mail,
    Phone,
    Building2,
    CalendarDays,
    IndianRupee,
    Hash,
    AlertCircle,
    ShieldCheck,
    BadgeCheck
} from 'lucide-react';

import { useAuth } from '../hooks/useAuth';

import { getEmployeeById } from '../services/employeeService';

import '../styles/dashboard.css';

import '../styles/employee-form.css';


function EmployeeDetails() {

    const { id } = useParams();

    const { user, loading: authLoading } = useAuth();

    const isAdmin = user?.role === 'ADMIN';

    const canViewEmail =
        isAdmin || user?.role === 'EMPLOYEE';

    const [employee, setEmployee] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const [retry, setRetry] = useState(0);


    // Fetch employee information

    useEffect(() => {

        if (authLoading) return;

        let cancelled = false;

        const fetchEmployee = async () => {

            setLoading(true);

            setEmployee(null);

            setError('');

            try {

                const data = await getEmployeeById(id);

                if (!cancelled) {

                    setEmployee(data);

                }

            } catch (error) {

                if (!cancelled) {

                    setError(
                        error.response?.data?.message ||
                        'Unable to load employee details.'
                    );

                }

            } finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }

        };

        fetchEmployee();

        return () => {

            cancelled = true;

        };

    }, [id, user?.id, user?.role, authLoading, retry]);


    // Generate initials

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

        if (!date) return 'â€”';

        const parsedDate = new Date(`${date}T00:00:00`);

        if (Number.isNaN(parsedDate.getTime())) return 'â€”';

        return parsedDate.toLocaleDateString('en-IN', {

            day: '2-digit',

            month: 'long',

            year: 'numeric'

        });

    };


    // Format salary

    const formatSalary = (salary) => {

        if (salary == null) return 'â€”';

        return new Intl.NumberFormat('en-IN', {

            style: 'currency',

            currency: 'INR',

            maximumFractionDigits: 2

        }).format(salary);

    };


    // Reusable information field

    const renderDetail = (Icon, label, value) => (

        <div className="emp-detail-item">

            <div className="emp-detail-icon">

                <Icon size={20} />

            </div>

            <div className="emp-detail-value">

                <span>{label}</span>

                <strong>{value ?? 'â€”'}</strong>

            </div>

        </div>

    );


    return (

        <div className="emp-form-page">

            <Link
                to="/employees"
                className="emp-back-link"
            >

                <ArrowLeft size={18} />

                Back to Employees

            </Link>


            <div className="emp-details-header">

                <div className="emp-page-heading">

                    <h1>Employee Details</h1>

                    <p>

                        View employee profile and employment information.

                    </p>

                </div>


                {isAdmin && employee && !loading && !authLoading && (

                    <Link
                        to={`/employees/edit/${id}`}
                        className="dashboard-primary-btn"
                    >

                        <Pencil size={17} />

                        Edit Employee

                    </Link>

                )}

            </div>


            {loading || authLoading ? (

                <div className="emp-page-state">

                    <div className="spinner-border text-primary" />

                    <p>Loading employee details...</p>

                </div>

            ) : error ? (

                <div className="emp-page-state">

                    <AlertCircle size={42} color="#ef4444" />

                    <h3>Unable to load employee</h3>

                    <p>{error}</p>

                    <button
                        className="dashboard-primary-btn"
                        onClick={() => setRetry(previous => previous + 1)}
                    >

                        Try Again

                    </button>

                </div>

            ) : employee && (

                <>

                    {/* Employee Profile */}

                    <div className="emp-profile-card">

                        <div className="emp-profile-avatar large">

                            {getInitials(employee.name)}

                        </div>

                        <div className="emp-profile-info">

                            <h2>{employee.name}</h2>

                            <p>{employee.designation}</p>

                            <span>Employee #{employee.id}</span>

                        </div>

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

                    </div>


                    {/* Employment Information */}

                    <section className="emp-details-card">

                        <div className="emp-section-heading">

                            <div className="emp-section-icon">

                                <BriefcaseBusiness size={22} />

                            </div>

                            <div>

                                <h2>Employment Information</h2>

                                <p>Employee position and organization details.</p>

                            </div>

                        </div>


                        <div className="emp-details-grid">

                            {renderDetail(
                                Hash,
                                'Employee ID',
                                `#${employee.id}`
                            )}

                            {renderDetail(
                                Building2,
                                'Department',
                                employee.department
                            )}

                            {renderDetail(
                                BriefcaseBusiness,
                                'Designation',
                                employee.designation
                            )}

                            {renderDetail(
                                CalendarDays,
                                'Joining Date',
                                formatDate(employee.joiningDate)
                            )}

                            {renderDetail(
                                BadgeCheck,
                                'Employment Status',
                                employee.status === 'ACTIVE'
                                    ? 'Active'
                                    : 'Inactive'
                            )}

                            {isAdmin && renderDetail(
                                IndianRupee,
                                'Salary',
                                formatSalary(employee.salary)
                            )}

                        </div>

                    </section>


                    {/* Contact Information */}

                    {canViewEmail && (

                        <section className="emp-details-card">

                            <div className="emp-section-heading">

                                <div className="emp-section-icon">

                                    <UserRound size={22} />

                                </div>

                                <div>

                                    <h2>Contact Information</h2>

                                    <p>Employee communication details.</p>

                                </div>

                            </div>


                            <div className="emp-details-grid">

                                {renderDetail(
                                    Mail,
                                    'Email Address',
                                    employee.email
                                )}

                                {isAdmin && renderDetail(
                                    Phone,
                                    'Phone Number',
                                    employee.phone
                                )}

                            </div>

                        </section>

                    )}


                    {/* Role Information */}

                    <div className="emp-privacy-note">

                        <ShieldCheck size={20} />

                        <span>

                            {isAdmin
                                ? 'You are viewing complete employee information as an administrator.'
                                : 'Employee information is displayed according to your access permissions.'
                            }

                        </span>

                    </div>

                </>

            )}

        </div>

    );

}

export default EmployeeDetails;