import { Link, useNavigate } from 'react-router-dom';

import {
    ShieldAlert,
    ArrowLeft,
    House
} from 'lucide-react';

import '../styles/errors.css';


function AccessDenied() {

    const navigate = useNavigate();

    const handleGoBack = () => {

        if (window.history.state?.idx > 0) {

            navigate(-1);

        } else {

            navigate('/', { replace: true });

        }

    };


    return (

        <div className="error-page">

            <div className="error-content">

                {/* Error Icon */}

                <div className="error-icon error-icon-danger">

                    <ShieldAlert size={42} />

                </div>


                {/* Error Code */}

                <h1 className="error-code error-code-danger">

                    403

                </h1>


                {/* Error Information */}

                <h2>Access Denied</h2>

                <p className="error-description">

                    You do not have permission to access this
                    page. Please contact your administrator
                    if you believe this is a mistake.

                </p>


                {/* Navigation Buttons */}

                <div className="error-actions">

                    <button
                        type="button"
                        className="error-secondary-btn"
                        onClick={handleGoBack}
                    >

                        <ArrowLeft size={18} />

                        Go Back

                    </button>


                    <Link
                        to="/"
                        replace
                        className="error-primary-btn"
                    >

                        <House size={18} />

                        Back to Dashboard

                    </Link>

                </div>


                {/* Application Information */}

                <div className="error-brand">

                    EmpManage · Employee Management System

                </div>

            </div>

        </div>

    );

}

export default AccessDenied;