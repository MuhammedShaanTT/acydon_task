import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            padding: scrolled ? '1rem' : '2rem 1rem',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <nav className={`glass-panel ${scrolled ? 'scrolled' : ''}`} style={{
                width: '100%',
                maxWidth: '1000px',
                padding: '0.75rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '999px',
                transition: 'all 0.4s ease'
            }}>
                <Link to="/" style={{ 
                    fontFamily: 'var(--font-display)', 
                    fontWeight: 700, 
                    fontSize: '1.25rem',
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                    textDecoration: 'none'
                }}>
                    Tiswa.
                </Link>

                <div className="nav-links desktop-only" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    <Link to="/" className="nav-item">Platform</Link>
                    <Link to="/" className="nav-item">Infrastructure</Link>
                    <Link to="/" className="nav-item">Customers</Link>
                    <Link to="/" className="nav-item">Pricing</Link>
                </div>

                <div className="nav-actions desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/login" className="nav-item">Sign in</Link>
                    <Link to="/register" className="btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
                        Get Started
                    </Link>
                </div>

                <button className="mobile-only menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                </button>
            </nav>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-panel mobile-menu"
                        style={{
                            position: 'absolute',
                            top: '80px',
                            left: '1rem',
                            right: '1rem',
                            padding: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem',
                            borderRadius: 'var(--radius-lg)'
                        }}
                    >
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item">Platform</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item">Infrastructure</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item">Customers</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item">Pricing</Link>
                        <hr style={{ borderColor: 'var(--border-subtle)', margin: '0.5rem 0' }} />
                        <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="nav-item">Sign in</Link>
                        <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn-primary" style={{ justifyContent: 'center' }}>
                            Get Started
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
