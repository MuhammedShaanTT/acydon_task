import { Link } from 'react-router-dom';
import { FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid var(--border-subtle)',
            padding: '4rem 2rem 2rem',
            marginTop: '4rem',
            background: 'var(--bg-base)'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '3rem',
                marginBottom: '4rem'
            }}>
                <div>
                    <Link to="/" style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontWeight: 700, 
                        fontSize: '1.25rem',
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                        display: 'inline-block',
                        marginBottom: '1rem'
                    }}>
                        Tiswa.
                    </Link>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '250px' }}>
                        The premium headless commerce engine for modern engineering teams.
                    </p>
                </div>
                
                <div>
                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>Platform</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Infrastructure</Link>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Edge Network</Link>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Pricing</Link>
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>Resources</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Documentation</Link>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>API Reference</Link>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Blog</Link>
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>Connect</h4>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FiTwitter /></a>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FiGithub /></a>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FiLinkedin /></a>
                    </div>
                </div>
            </div>

            <div className="container" style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                    &copy; {new Date().getFullYear()} Tiswa Technologies Inc. All rights reserved.
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                    <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link>
                    <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</Link>
                </div>
            </div>
        </footer>
    );
}
