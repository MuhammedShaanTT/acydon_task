import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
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
            padding: scrolled ? 'var(--space-16) 0' : 'var(--space-32) 0',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex',
            justifyContent: 'center'
        }}>
            {/* The navbar locks perfectly into the 1400px grid padding using the container class */}
            <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
                <nav className={`glass-surface ${scrolled ? 'scrolled' : ''}`} style={{
                    width: '100%',
                    padding: 'var(--space-12) var(--space-24)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 'var(--radius-xl)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    background: scrolled ? 'var(--bg-surface-primary)' : 'rgba(12, 12, 16, 0.4)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: scrolled ? 'var(--shadow-medium)' : 'none'
                }}>
                    <Link to="/" style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontWeight: 700, 
                        fontSize: '1.25rem',
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        Tiswa.
                    </Link>

                    <div className="nav-links desktop-only" style={{ display: 'flex', gap: 'var(--space-32)', alignItems: 'center' }}>
                        <Link to="/" className="nav-item">Platform</Link>
                        <Link to="/" className="nav-item">Infrastructure</Link>
                        <Link to="/" className="nav-item">Customers</Link>
                        <Link to="/" className="nav-item">Pricing</Link>
                    </div>

                    <div className="nav-actions desktop-only" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
                        <Link to="/login" className="nav-item">Sign in</Link>
                        <Link to="/register" className="btn-primary" style={{ padding: 'var(--space-8) var(--space-20)', fontSize: '0.9rem' }}>
                            Get Started
                        </Link>
                    </div>

                    <button className="mobile-only menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </nav>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="glass-surface mobile-menu"
                        style={{
                            position: 'absolute',
                            top: '100px',
                            left: 'var(--space-24)',
                            right: 'var(--space-24)',
                            padding: 'var(--space-32)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-24)',
                            borderRadius: 'var(--radius-xl)'
                        }}
                    >
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item" style={{ fontSize: '1.1rem' }}>Platform</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item" style={{ fontSize: '1.1rem' }}>Infrastructure</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item" style={{ fontSize: '1.1rem' }}>Customers</Link>
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-item" style={{ fontSize: '1.1rem' }}>Pricing</Link>
                        <hr style={{ borderColor: 'var(--border-subtle)', margin: 'var(--space-8) 0', borderTop: 'none' }} />
                        <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="nav-item" style={{ fontSize: '1.1rem' }}>Sign in</Link>
                        <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn-primary" style={{ justifyContent: 'center', padding: 'var(--space-16)' }}>
                            Get Started <FiArrowRight className="arrow" />
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
