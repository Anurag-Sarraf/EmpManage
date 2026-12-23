import { Building2, Code2 } from 'lucide-react';

import { Link } from 'react-router-dom';

function Footer() {

    const currentYear = new Date().getFullYear();

    return (

        <footer className="emp-footer">

            <div className="footer-container">

                <div className="footer-brand">

                    <Building2 size={18} />

                    <span>
                        © {currentYear} EmpManage.
                        All rights reserved.
                    </span>

                </div>

                <div className="footer-links">

                    <Link to="/">
                        Dashboard
                    </Link>

                    <Link to="/employees">
                        Employees
                    </Link>

                </div>

                <div className="footer-tech">

                    <Code2 size={17} />

                    <span>
                        Built with React & Spring Boot
                    </span>

                </div>

            </div>

        </footer>

    );
}

export default Footer;