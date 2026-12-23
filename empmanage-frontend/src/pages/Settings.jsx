import { Link } from 'react-router-dom';

import {
    Settings as SettingsIcon,
    Palette,
    Sun,
    Moon,
    CheckCircle2,
    UserRound,
    LockKeyhole,
    ChevronRight,
    ShieldCheck,
    Info
} from 'lucide-react';

import { useTheme } from '../hooks/useTheme';

import { useAuth } from '../hooks/useAuth';

import '../styles/settings.css';


function Settings() {

    const { theme, toggleTheme } = useTheme();

    const { isAuthenticated } = useAuth();


    // Change application theme

    const handleThemeChange = (selectedTheme) => {

        if (theme !== selectedTheme) {

            toggleTheme();

        }

    };


    return (

        <div className="settings-page">

            {/* Page Header */}

            <div className="settings-header">

                <div className="settings-header-icon">

                    <SettingsIcon size={28} />

                </div>

                <div>

                    <h1>Settings</h1>

                    <p>
                        Manage your application preferences
                        and account settings.
                    </p>

                </div>

            </div>


            {/* Appearance Settings */}

            <section className="settings-card">

                <div className="settings-section-header">

                    <div className="settings-section-icon">

                        <Palette size={23} />

                    </div>

                    <div>

                        <h2>Appearance</h2>

                        <p>
                            Customize your workspace theme.
                        </p>

                    </div>

                </div>


                <div className="settings-theme-grid">

                    {/* Light Theme */}

                    <button
                        type="button"
                        className={`settings-theme-option ${
                            theme === 'light'
                                ? 'selected'
                                : ''
                        }`}
                        onClick={() =>
                            handleThemeChange('light')
                        }
                        aria-pressed={theme === 'light'}
                    >

                        <div className="settings-theme-preview
                            settings-light-preview">

                            <div className="settings-preview-navbar">

                                <span></span>

                                <span></span>

                                <span></span>

                            </div>

                            <div className="settings-preview-content">

                                <div className="settings-preview-cards">

                                    <span></span>

                                    <span></span>

                                    <span></span>

                                </div>

                                <div className="settings-preview-panel">

                                    <span></span>

                                    <span></span>

                                    <span></span>

                                </div>

                            </div>

                        </div>


                        <div className="settings-theme-label">

                            <Sun size={20} />

                            <span>Light mode</span>

                            {theme === 'light' && (

                                <CheckCircle2
                                    size={20}
                                    className="settings-theme-check"
                                />

                            )}

                        </div>

                        <p>Clean and bright appearance</p>

                    </button>


                    {/* Dark Theme */}

                    <button
                        type="button"
                        className={`settings-theme-option ${
                            theme === 'dark'
                                ? 'selected'
                                : ''
                        }`}
                        onClick={() =>
                            handleThemeChange('dark')
                        }
                        aria-pressed={theme === 'dark'}
                    >

                        <div className="settings-theme-preview
                            settings-dark-preview">

                            <div className="settings-preview-navbar">

                                <span></span>

                                <span></span>

                                <span></span>

                            </div>

                            <div className="settings-preview-content">

                                <div className="settings-preview-cards">

                                    <span></span>

                                    <span></span>

                                    <span></span>

                                </div>

                                <div className="settings-preview-panel">

                                    <span></span>

                                    <span></span>

                                    <span></span>

                                </div>

                            </div>

                        </div>


                        <div className="settings-theme-label">

                            <Moon size={20} />

                            <span>Dark mode</span>

                            {theme === 'dark' && (

                                <CheckCircle2
                                    size={20}
                                    className="settings-theme-check"
                                />

                            )}

                        </div>

                        <p>Comfortable low-light appearance</p>

                    </button>

                </div>

                <div className="settings-note">

                    <CheckCircle2 size={16} />

                    Your theme preference is saved automatically.

                </div>

            </section>


            {/* Account Settings */}

            {isAuthenticated && (

                <section className="settings-card">

                    <div className="settings-section-header">

                        <div className="settings-section-icon">

                            <UserRound size={23} />

                        </div>

                        <div>

                            <h2>Account Settings</h2>

                            <p>
                                Manage your personal information
                                and account security.
                            </p>

                        </div>

                    </div>


                    <Link
                        to="/profile"
                        className="settings-action"
                    >

                        <div className="settings-action-icon">

                            <UserRound size={21} />

                        </div>

                        <div className="settings-action-content">

                            <h3>Personal Information</h3>

                            <p>
                                Update your name and username.
                            </p>

                        </div>

                        <ChevronRight size={20} />

                    </Link>


                    <Link
                        to="/profile"
                        className="settings-action"
                    >

                        <div className="settings-action-icon">

                            <LockKeyhole size={21} />

                        </div>

                        <div className="settings-action-content">

                            <h3>Change Password</h3>

                            <p>
                                Update your account password.
                            </p>

                        </div>

                        <ChevronRight size={20} />

                    </Link>


                    <div className="settings-security-note">

                        <ShieldCheck size={20} />

                        <span>
                            For security, you will need to sign
                            in again after updating your profile.
                        </span>

                    </div>

                </section>

            )}


            {/* About Application */}

            <section className="settings-card">

                <div className="settings-section-header">

                    <div className="settings-section-icon">

                        <Info size={23} />

                    </div>

                    <div>

                        <h2>About EmpManage</h2>

                        <p>
                            Application information and technology.
                        </p>

                    </div>

                </div>


                <div className="settings-info-list">

                    <div className="settings-info-row">

                        <span>Application</span>

                        <strong>EmpManage</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Version</span>

                        <strong>1.0.0</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Application Type</span>

                        <strong>Employee Management System</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Frontend</span>

                        <strong>React.js</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Backend</span>

                        <strong>Java &amp; Spring Boot</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Database</span>

                        <strong>MySQL</strong>

                    </div>

                    <div className="settings-info-row">

                        <span>Authentication</span>

                        <strong>Spring Security</strong>

                    </div>

                </div>

            </section>

        </div>

    );

}

export default Settings;