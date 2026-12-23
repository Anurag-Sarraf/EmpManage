import { useState } from 'react';

import {
    Link,
    NavLink,
    useLocation,
    useNavigate
} from 'react-router-dom';

import {
    Building2,
    LayoutDashboard,
    Users,
    ShieldCheck,
    UserCircle,
    Settings,
    Sun,
    Moon,
    Menu,
    X,
    LogIn,
    LogOut,
    UserPlus,
    ChevronDown
} from 'lucide-react';

import { toast } from 'react-toastify';

import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';

import '../styles/navbar.css';

function Navbar() {

    const location = useLocation();

    return <NavbarContent key={location.pathname} />;
}

function NavbarContent() {

    const { theme, toggleTheme } = useTheme();

    const {
        user,
        role,
        loading,
        authError,
        isAuthenticated,
        isAdmin,
        isGuest,
        logout,
        checkAuth
    } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);

    const [profileOpen, setProfileOpen] = useState(false);

    const [loggingOut, setLoggingOut] = useState(false);

   const navigate = useNavigate();


    // Public navigation links

    const navigationLinks = [

        {
            name: 'Dashboard',
            path: '/',
            icon: LayoutDashboard
        },

        {
            name: 'Employees',
            path: '/employees',
            icon: Users
        }

    ];


    // Admin-only navigation

    if (isAdmin) {

        navigationLinks.push({

            name: 'Users',
            path: '/users',
            icon: ShieldCheck

        });

    }


    // Handle logout

    const handleLogout = async () => {

        setLoggingOut(true);

        try {

            await logout();

            setProfileOpen(false);
            setMenuOpen(false);

            toast.success('Logged out successfully');

            navigate('/', { replace: true });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                'Logout failed. Please try again.'
            );

        } finally {

            setLoggingOut(false);

        }

    };


    // Generate profile initials

    const initials = user
        ? (
            (user.firstname?.charAt(0) || '') +
            (user.lastname?.charAt(0) || '')
        ).toUpperCase() || 'U'
        : 'G';


    return (

        <header className="emp-navbar">

            <div className="navbar-container">

                {/* Application Branding */}

                <Link to="/" className="brand">

                    <div className="brand-icon">
                        <Building2 size={23} />
                    </div>

                    <span className="brand-name">
                        Emp<span>Manage</span>
                    </span>

                </Link>


                {/* Main Navigation */}

                <nav
                    aria-label="Main navigation"
                    className={`nav-menu ${
                        menuOpen ? 'open' : ''
                    }`}
                >

                    {navigationLinks.map((item) => {

                        const Icon = item.icon;

                        return (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `emp-nav-link ${
                                        isActive ? 'active' : ''
                                    }`
                                }
                            >

                                <Icon size={18} />

                                <span>{item.name}</span>

                            </NavLink>

                        );

                    })}

                </nav>


                {/* Navbar Actions */}

                <div className="nav-actions">

                    {/* Theme Toggle */}

                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={toggleTheme}
                        title={
                            theme === 'light'
                                ? 'Switch to Dark Mode'
                                : 'Switch to Light Mode'
                        }
                        aria-label={
                            theme === 'light'
                                ? 'Switch to Dark Mode'
                                : 'Switch to Light Mode'
                        }
                    >

                        {theme === 'light'
                            ? <Moon size={19} />
                            : <Sun size={19} />
                        }

                    </button>


                    {/* Authentication Loading */}

                    {loading && (

                        <div
                            className="spinner-border
                                spinner-border-sm text-primary"
                            role="status"
                        >

                            <span className="visually-hidden">
                                Checking session...
                            </span>

                        </div>

                    )}


                    {/* Session Verification Error */}

                    {!loading && authError && (

                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={checkAuth}
                            title={authError}
                        >
                            Retry
                        </button>

                    )}


                    {/* Guest Navigation */}

                    {isGuest && (

                        <>

                            <Link
                                to="/login"
                                className="nav-login"
                            >

                                <LogIn size={17} />

                                <span>Sign in</span>

                            </Link>

                            <Link
                                to="/register"
                                className="nav-register"
                            >

                                <UserPlus size={17} />

                                <span>Register</span>

                            </Link>

                        </>

                    )}


                    {/* Authenticated User */}

                    {!loading && isAuthenticated && (

                        <div className="profile-wrapper">

                            <button
                                type="button"
                                className="profile-trigger"
                                onClick={() => {

                                    setProfileOpen(
                                        previous => !previous
                                    );

                                    setMenuOpen(false);

                                }}
                                aria-expanded={profileOpen}
                                aria-label="Account options"
                            >

                                <div className="profile-avatar">

                                    {initials}

                                </div>

                                <div className="profile-info">

                                    <span className="profile-name">

                                        {user.firstname}

                                    </span>

                                    <span className="profile-role">

                                        {role === 'ADMIN'
                                            ? 'Administrator'
                                            : 'Employee'
                                        }

                                    </span>

                                </div>

                                <ChevronDown
                                    size={16}
                                    className="profile-chevron"
                                />

                            </button>


                            {/* Profile Dropdown */}

                            {profileOpen && (

                                <div className="profile-dropdown">

                                    <div className="dropdown-user-info">

                                        <strong>

                                            {user.firstname}{' '}
                                            {user.lastname}

                                        </strong>

                                        <span>

                                            @{user.username}

                                        </span>

                                        <span
                                            className={`role-badge ${
                                                isAdmin
                                                    ? 'admin-role'
                                                    : 'employee-role'
                                            }`}
                                        >

                                            {role}

                                        </span>

                                    </div>

                                    <div className="profile-divider" />

                                    <Link
                                        to="/profile"
                                        className="profile-menu-item"
                                        onClick={() =>
                                            setProfileOpen(false)
                                        }
                                    >

                                        <UserCircle size={18} />

                                        My Profile

                                    </Link>

                                    <Link
                                        to="/settings"
                                        className="profile-menu-item"
                                        onClick={() =>
                                            setProfileOpen(false)
                                        }
                                    >

                                        <Settings size={18} />

                                        Settings

                                    </Link>

                                    <div className="profile-divider" />

                                    <button
                                        type="button"
                                        className="profile-menu-item
                                            logout-button"
                                        onClick={handleLogout}
                                        disabled={loggingOut}
                                    >

                                        <LogOut size={18} />

                                        {loggingOut
                                            ? 'Signing out...'
                                            : 'Sign out'
                                        }

                                    </button>

                                </div>

                            )}

                        </div>

                    )}


                    {/* Mobile Menu */}

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => {

                            setMenuOpen(previous => !previous);

                            setProfileOpen(false);

                        }}
                        aria-label={
                            menuOpen
                                ? 'Close navigation'
                                : 'Open navigation'
                        }
                        aria-expanded={menuOpen}
                    >

                        {menuOpen
                            ? <X size={24} />
                            : <Menu size={24} />
                        }

                    </button>

                </div>

            </div>

        </header>

    );

}

export default Navbar;