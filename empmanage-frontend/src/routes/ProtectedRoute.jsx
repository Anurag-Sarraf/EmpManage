import {
    Navigate,
    Outlet
} from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';


function ProtectedRoute({ allowedRoles = [] }) {

    const {
        user,
        isAuthenticated,
        loading
    } = useAuth();


    // Wait for session verification

    if (loading) {

        return (

            <div
                className="d-flex flex-column
                    align-items-center
                    justify-content-center"
                style={{ minHeight: '50vh' }}
            >

                <div
                    className="spinner-border text-primary"
                    role="status"
                >

                    <span className="visually-hidden">
                        Loading...
                    </span>

                </div>

                <p
                    className="mt-3"
                    style={{
                        color: 'var(--text-secondary)'
                    }}
                >
                    Verifying your session...
                </p>

            </div>

        );

    }


    // Redirect unauthenticated users

    if (!isAuthenticated || !user) {

        return <Navigate to="/login" replace />;

    }


    // Check role-based permissions

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user.role)
    ) {

        return (
            <Navigate
                to="/access-denied"
                replace
            />
        );

    }


    // Render authorized page

    return <Outlet />;

}

export default ProtectedRoute;