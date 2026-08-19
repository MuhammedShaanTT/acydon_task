import { Link } from 'react-router-dom';
import { FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 'var(--space-64)',
            paddingBottom: 'var(--space-32)',
            background: 'var(--bg-base)'
        }}>
            <div className="container footer-grid" style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 1fr',
                gap: 'var(--space-48)',
                marginBottom: 'var(--space-64)'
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
                        marginBottom: 'var(--space-16)'
                    }}>
                        Tiswa.
                    </Link>
                    <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '280px' }}>
                        The premium headless commerce engine for modern engineering teams.
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: 'var(--space-24)', fontWeight: 600 }}>Platform</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
                        {['Infrastructure', 'Edge Network', 'Pricing'].map((item, i) => (
                            <Link key={i} to="/" style={{ color: 'var(--text-tertiary)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s ease' }}
                                onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                                onMouseOut={(e) => e.target.style.color = 'var(--text-tertiary)'}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: 'var(--space-24)', fontWeight: 600 }}>Resources</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
                        {['Documentation', 'API Reference', 'Blog'].map((item, i) => (
                            <Link key={i} to="/" style={{ color: 'var(--text-tertiary)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s ease' }}
                                onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                                onMouseOut={(e) => e.target.style.color = 'var(--text-tertiary)'}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: 'var(--space-24)', fontWeight: 600 }}>Connect</h4>
                    <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                        {[FiTwitter, FiGithub, FiLinkedin].map((Icon, i) => (
                            <a key={i} href="#" style={{
                                color: 'var(--text-tertiary)',
                                transition: 'color 0.2s ease'
                            }}
                            onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                            onMouseOut={(e) => e.target.style.color = 'var(--text-tertiary)'}
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container" style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 'var(--space-24)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 'var(--space-16)'
            }}>
                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                    &copy; {new Date().getFullYear()} Tiswa Technologies Inc.
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-24)', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                    <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link>
                    <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</Link>
                </div>
            </div>
        </footer>
    );
}
