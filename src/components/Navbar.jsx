import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiSun, FiMoon, FiGithub } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="navbar-inner" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <Link to="/" className="navbar-brand" onClick={closeMenu}>
                    <span className="brand-text" style={{ fontFamily: 'var(--font-sans)', fontWeight: '700', letterSpacing: '-0.03em', fontSize: '1.4rem' }}>Shopverse.</span>
                </Link>

                <div className="navbar-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className={`navbar-links ${menuOpen ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <Link to="/" className="nav-link" onClick={closeMenu}>Platform</Link>
                        <Link to="/" className="nav-link" onClick={closeMenu}>Developers</Link>
                        <Link to="/" className="nav-link" onClick={closeMenu}>Pricing</Link>
                        
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginLeft: '1rem' }}>
                            <Link to="/login" className="nav-link" onClick={closeMenu}>Sign In</Link>
                            <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.8rem', letterSpacing: '0.02em', textTransform: 'none', borderRadius: '8px' }} onClick={closeMenu}>Start Free</Link>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <a href="https://github.com/MuhammedShaanTT/shopverse-frontend" target="_blank" rel="noreferrer" className="theme-toggle" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? <FiMoon /> : <FiSun />}
                        </button>
                        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                            {menuOpen ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </div>

                {menuOpen && <div className="navbar-overlay" onClick={closeMenu} />}
            </div>
        </nav>
    );
}
