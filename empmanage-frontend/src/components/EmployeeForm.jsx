import { useState } from 'react';

import { Link } from 'react-router-dom';

import {
    UserRound,
    BriefcaseBusiness,
    Save,
    LoaderCircle,
    AlertCircle
} from 'lucide-react';

import '../styles/employee-form.css';


function EmployeeForm({
    initialValues = {},
    onSubmit,
    submitLabel = 'Save Employee'
}) {

    const [formData, setFormData] = useState({

        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        joiningDate: '',
        salary: '',
        status: 'ACTIVE',

        ...initialValues

    });

    const [errors, setErrors] = useState({});

    const [serverError, setServerError] = useState('');

    const [submitting, setSubmitting] = useState(false);


    // Handle input changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setErrors(previous => ({
            ...previous,
            [name]: ''
        }));

        setServerError('');

    };


    // Frontend validation

    const validate = () => {

        const newErrors = {};

        if (!formData.name.trim()) {

            newErrors.name = 'Employee name is required';

        }

        if (!formData.email.trim()) {

            newErrors.email = 'Email is required';

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {

            newErrors.email = 'Enter a valid email address';

        }

        if (!/^[0-9]{10,15}$/.test(formData.phone.trim())) {

            newErrors.phone =
                'Phone number must contain 10 to 15 digits';

        }

        if (!formData.department.trim()) {

            newErrors.department = 'Department is required';

        }

        if (!formData.designation.trim()) {

            newErrors.designation = 'Designation is required';

        }

        if (!formData.joiningDate) {

            newErrors.joiningDate = 'Joining date is required';

        }

        if (String(formData.salary).trim() === '') {

            newErrors.salary = 'Salary is required';

        } else if (
            !/^\d{1,10}(\.\d{1,2})?$/.test(String(formData.salary))
        ) {

            newErrors.salary =
                'Enter a valid non-negative salary with up to 2 decimal places';

        }

        if (!['ACTIVE', 'INACTIVE'].includes(formData.status)) {

            newErrors.status = 'Select a valid status';

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };


    // Submit employee data

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (submitting || !validate()) return;

        setSubmitting(true);

        setServerError('');


        const employeeData = {

            name: formData.name.trim(),

            email: formData.email.trim(),

            phone: formData.phone.trim(),

            department: formData.department.trim(),

            designation: formData.designation.trim(),

            joiningDate: formData.joiningDate,

            salary: String(formData.salary),

            status: formData.status

        };


        try {

            await onSubmit(employeeData);

        } catch (error) {

            const data = error.response?.data;

            const fieldErrors =
                data?.errors ||
                data?.fieldErrors ||
                (
                    typeof data?.message === 'object'
                        ? data.message
                        : null
                );

            if (fieldErrors && typeof fieldErrors === 'object') {

                setErrors(fieldErrors);

            }

            setServerError(

                typeof data?.message === 'string'
                    ? data.message
                    : 'Unable to save employee. Please check your information.'

            );

        } finally {

            setSubmitting(false);

        }

    };


    // Reusable input field

    const renderInput = (
        name,
        label,
        placeholder,
        type = 'text',
        additionalProps = {}
    ) => (

        <div className="emp-form-field">

            <label htmlFor={name}>

                {label} <span className="emp-required">*</span>

            </label>

            <input

                id={name}

                name={name}

                type={type}

                placeholder={placeholder}

                value={formData[name] ?? ''}

                onChange={handleChange}

                className={errors[name] ? 'emp-input-error' : ''}

                aria-invalid={Boolean(errors[name])}

                aria-describedby={
                    errors[name] ? `${name}-error` : undefined
                }

                disabled={submitting}

                {...additionalProps}

            />

            {errors[name] && (

                <span
                    id={`${name}-error`}
                    className="emp-field-error"
                >

                    {errors[name]}

                </span>

            )}

        </div>

    );


    return (

        <form
            className="emp-form-card"
            onSubmit={handleSubmit}
            noValidate
        >

            {serverError && (

                <div className="emp-form-alert" role="alert">

                    <AlertCircle size={20} />

                    <span>{serverError}</span>

                </div>

            )}


            {/* Personal Information */}

            <section className="emp-form-section">

                <div className="emp-section-heading">

                    <div className="emp-section-icon">

                        <UserRound size={22} />

                    </div>

                    <div>

                        <h2>Personal Information</h2>

                        <p>Basic employee contact information.</p>

                    </div>

                </div>


                <div className="emp-form-grid">

                    <div className="emp-full-width">

                        {renderInput(
                            'name',
                            'Full Name',
                            'Enter employee name'
                        )}

                    </div>

                    {renderInput(
                        'email',
                        'Email Address',
                        'name@example.com',
                        'email'
                    )}

                    {renderInput(
                        'phone',
                        'Phone Number',
                        'Enter phone number',
                        'tel',
                        {
                            maxLength: 15,
                            inputMode: 'numeric'
                        }
                    )}

                </div>

            </section>


            {/* Employment Information */}

            <section className="emp-form-section">

                <div className="emp-section-heading">

                    <div className="emp-section-icon">

                        <BriefcaseBusiness size={22} />

                    </div>

                    <div>

                        <h2>Employment Information</h2>

                        <p>Department, position and employment details.</p>

                    </div>

                </div>


                <div className="emp-form-grid">

                    {renderInput(
                        'department',
                        'Department',
                        'e.g. Information Technology'
                    )}

                    {renderInput(
                        'designation',
                        'Designation',
                        'e.g. Java Developer'
                    )}

                    {renderInput(
                        'joiningDate',
                        'Joining Date',
                        '',
                        'date'
                    )}

                    {renderInput(
                        'salary',
                        'Salary (₹)',
                        'Enter salary amount',
                        'number',
                        {
                            min: 0,
                            max: 9999999999.99,
                            step: '0.01'
                        }
                    )}


                    <div className="emp-form-field">

                        <label htmlFor="status">

                            Employment Status

                            <span className="emp-required"> *</span>

                        </label>

                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            disabled={submitting}
                            aria-invalid={Boolean(errors.status)}
                            aria-describedby={
                                errors.status ? 'status-error' : undefined
                            }
                        >

                            <option value="ACTIVE">Active</option>

                            <option value="INACTIVE">Inactive</option>

                        </select>

                        {errors.status && (

                            <span
                                id="status-error"
                                className="emp-field-error"
                            >

                                {errors.status}

                            </span>

                        )}

                    </div>

                </div>

            </section>


            {/* Form Actions */}

            <div className="emp-form-actions">

                <span className="emp-form-note">

                    Fields marked with * are required.

                </span>

                <div className="emp-action-group">

                    <Link
                        to="/employees"
                        className="dashboard-secondary-btn"
                    >

                        Cancel

                    </Link>

                    <button
                        type="submit"
                        className="dashboard-primary-btn"
                        disabled={submitting}
                    >

                        {submitting ? (

                            <LoaderCircle
                                size={18}
                                className="dashboard-spin"
                            />

                        ) : (

                            <Save size={18} />

                        )}

                        {submitting ? 'Saving...' : submitLabel}

                    </button>

                </div>

            </div>

        </form>

    );

}

export default EmployeeForm;