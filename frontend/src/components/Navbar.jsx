import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, LogOut, User, ArrowRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-logo">
                    <ShieldCheck size={28} className="text-primary" style={{ color: 'var(--primary-color)' }} />
                    PassGen
                </Link>

                <div className="nav-links">
                    {user ? (
                        <>
                            <span className="nav-link">
                                <User size={18} />
                                {user.name}
                            </span>
                            <button
                                onClick={logout}
                                className="btn-secondary"
                                style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={`nav-link ${isActive('/login')}`}>
                                <User size={18} /> Login
                            </Link>
                            <Link to="/register" className="btn" style={{ textDecoration: 'none', gap: '0.5rem' }}>
                                Get Started <ArrowRight size={18} />
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
