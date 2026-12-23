import { Link, useNavigate, Navigate } from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';

import { toast } from 'react-toastify';

import { useAuth } from '../hooks/useAuth';

import EmployeeForm from '../components/EmployeeForm';

import { addEmployee } from '../services/employeeService';

import '../styles/dashboard.css';

import '../styles/employee-form.css';


function AddEmployee() {

    const navigate = useNavigate();

    const { user, loading } = useAuth();


    // Create employee

    const handleAddEmployee = async (employeeData) => {

        await addEmployee(employeeData);

        toast.success('Employee added successfully!');

        navigate('/employees');

    };


    // Wait for authentication

    if (loading) {

        return (

            <div className="emp-page-state">

                <div className="spinner-border text-primary" />

                <p>Loading...</p>

            </div>

        );

    }


    // Guest restriction

    if (!user) {

        return <Navigate to="/login" replace />;

    }


    // Employee restriction

    if (user.role !== 'ADMIN') {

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

                <h1>Add Employee</h1>

                <p>

                    Create a new employee record in your organization.

                </p>

            </div>


            <EmployeeForm

                onSubmit={handleAddEmployee}

                submitLabel="Save Employee"

            />

        </div>

    );

}

export default AddEmployee;