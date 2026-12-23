import { Link, useNavigate } from 'react-router-dom';

import {
    FileSearch,
    ArrowLeft,
    House
} from 'lucide-react';

import '../styles/errors.css';


function NotFound() {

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

                <div className="error-icon error-icon-primary">

                    <FileSearch size={42} />

                </div>


                {/* Error Code */}

                <h1 className="error-code error-code-primary">

                    404

                </h1>


                {/* Error Information */}

                <h2>Page Not Found</h2>

                <p className="error-description">

                    The page you are looking for does not exist
                    or may have been moved. Please check the URL
                    or return to the dashboard.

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

export default NotFound;