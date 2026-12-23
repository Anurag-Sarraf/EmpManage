import { useEffect, useState } from 'react';

import {
    Link,
    useParams,
    useNavigate,
    Navigate
} from 'react-router-dom';

import {
    ArrowLeft,
    AlertCircle
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import EmployeeForm from '../components/EmployeeForm';

import {
    getEmployeeById,
    updateEmployee
} from '../services/employeeService';

import '../styles/dashboard.css';

import '../styles/employee-form.css';


function EditEmployee() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { user, loading: authLoading } = useAuth();

    const isAdmin = user?.role === 'ADMIN';

    const [employee, setEmployee] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const [retry, setRetry] = useState(0);


    // Fetch existing employee information

    useEffect(() => {

        if (authLoading || !isAdmin) return;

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
                        'Unable to retrieve employee information.'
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

    }, [id, isAdmin, authLoading, retry, user?.id]);


    // Update employee

    const handleUpdateEmployee = async (employeeData) => {

        await updateEmployee(id, employeeData);

        toast.success('Employee updated successfully!');

        navigate('/employees');

    };


    // Authentication restrictions

    if (authLoading) {

        return (

            <div className="emp-page-state">

                <div className="spinner-border text-primary" />

                <p>Loading...</p>

            </div>

        );

    }

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    if (!isAdmin) {

        return <Navigate to="/access-denied" replace />;

    }


    return (

        <div className="emp-form-page">

            <Link
                to="/employees"
                className="emp-back-link"
            >

                <ArrowLeft size={18} />

                Back to Employees

            </Link>


            <div className="emp-page-heading">

                <h1>Edit Employee</h1>

                <p>

                    Update employee information and employment details.

                </p>

            </div>


            {loading ? (

                <div className="emp-page-state">

                    <div className="spinner-border text-primary" />

                    <p>Loading employee information...</p>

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

                    <div className="emp-edit-banner">

                        <div className="emp-profile-avatar">

                            {employee.name
                                ?.split(/\s+/)
                                .slice(0, 2)
                                .map(word => word[0]?.toUpperCase())
                                .join('')}

                        </div>

                        <div>

                            <h3>{employee.name}</h3>

                            <p>

                                Employee #{employee.id} Â· {employee.designation}

                            </p>

                        </div>

                    </div>


                    <EmployeeForm

                        key={employee.id}

                        initialValues={employee}

                        onSubmit={handleUpdateEmployee}

                        submitLabel="Update Employee"

                    />

                </>

            )}

        </div>

    );

}

export default EditEmployee;