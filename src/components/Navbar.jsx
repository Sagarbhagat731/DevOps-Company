import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cloud } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <Cloud className="logo-icon" size={28} />
                    <span>DevOpsPortal</span>
                </Link>

                <div className="mobile-icon" onClick={toggleMenu}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>

                <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>
                            Home
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/youtube" className={`nav-link ${isActive('/youtube')}`} onClick={closeMenu}>
                            YouTube
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/udemy" className={`nav-link ${isActive('/udemy')}`} onClick={closeMenu}>
                            Udemy
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/freelance" className={`nav-link ${isActive('/freelance')}`} onClick={closeMenu}>
                            Freelance
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className={`nav-link ${isActive('/contact')}`} onClick={closeMenu}>
                            Contact
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
