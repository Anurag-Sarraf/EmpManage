import { Routes, Route } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';

import { useTheme } from './hooks/useTheme';

import MainLayout from './layouts/MainLayout';

import ProtectedRoute from './routes/ProtectedRoute';


// Dashboard

import Dashboard from './pages/Dashboard';


// Employee Management

import Employees from './pages/Employees';
import EmployeeDetails from './pages/EmployeeDetails';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';


// User Management

import Users from './pages/Users';
import EditUser from './pages/EditUser';


// Authentication

import Login from './pages/Login';
import Register from './pages/Register';


// Account

import Profile from './pages/Profile';
import Settings from './pages/Settings';


// Error Pages

import AccessDenied from './pages/AccessDenied';
import NotFound from './pages/NotFound';


function App() {

    const { theme } = useTheme();

    return (

        <>

            <Routes>

                <Route element={<MainLayout />}>


                    {/* =========================
                        PUBLIC ROUTES
                    ========================= */}


                    <Route
                        index
                        element={<Dashboard />}
                    />

                    <Route
                        path="employees"
                        element={<Employees />}
                    />

                    <Route
                        path="employees/:id"
                        element={<EmployeeDetails />}
                    />

                    <Route
                        path="login"
                        element={<Login />}
                    />

                    <Route
                        path="register"
                        element={<Register />}
                    />

                    <Route
                        path="settings"
                        element={<Settings />}
                    />


                    {/* =========================
                        ADMIN ONLY ROUTES
                    ========================= */}


                    <Route
                        element={
                            <ProtectedRoute
                                allowedRoles={['ADMIN']}
                            />
                        }
                    >

                        <Route
                            path="employees/add"
                            element={<AddEmployee />}
                        />

                        <Route
                            path="employees/edit/:id"
                            element={<EditEmployee />}
                        />

                        <Route
                            path="users"
                            element={<Users />}
                        />

                        <Route
                            path="users/edit/:id"
                            element={<EditUser />}
                        />

                    </Route>


                    {/* =========================
                        AUTHENTICATED ROUTES
                    ========================= */}


                    <Route
                        element={
                            <ProtectedRoute
                                allowedRoles={[
                                    'ADMIN',
                                    'EMPLOYEE'
                                ]}
                            />
                        }
                    >

                        <Route
                            path="profile"
                            element={<Profile />}
                        />

                    </Route>


                    {/* =========================
                        ERROR PAGES
                    ========================= */}


                    <Route
                        path="access-denied"
                        element={<AccessDenied />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />


                </Route>

            </Routes>


            {/* Toast Notifications */}

            <ToastContainer
                position="top-right"
                theme={theme}
                autoClose={3000}
                style={{
                    top: 'calc(var(--navbar-height) + 10px)'
                }}
            />

        </>

    );

}

export default App;