import { motion } from 'framer-motion';
import { FiArrowRight, FiActivity, FiGlobe, FiServer, FiTrendingUp, FiShield, FiUsers } from 'react-icons/fi';
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { v: 4000 }, { v: 5200 }, { v: 7800 }, { v: 6100 }, { v: 8900 }, { v: 11200 }, { v: 14500 }, { v: 12800 }, { v: 15600 }
];

const barData = [
  { v: 40 }, { v: 65 }, { v: 45 }, { v: 80 }, { v: 55 }, { v: 90 }, { v: 70 }
];

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
    return (
        <section style={{
            minHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 'var(--space-128)',
            paddingBottom: 'var(--space-32)',
            position: 'relative'
        }}>
            {/* Hero-specific ambient glow */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '900px',
                height: '500px',
                background: 'radial-gradient(ellipse, rgba(99, 102, 241, 0.12) 0%, transparent 65%)',
                filter: 'blur(60px)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>

                {/* Eyebrow Pill */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease }}
                >
                    <div className="glass-pill-eyebrow" style={{ marginBottom: 'var(--space-32)' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                        The Modern Commerce Engine
                    </div>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    className="text-display-hero"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.08, ease }}
                    style={{ marginBottom: 'var(--space-24)' }}
                >
                    Turn complex work into<br />
                    <span className="text-gradient-subtle">beautifully simple</span> scale.
                </motion.h1>

                {/* Supporting Copy */}
                <motion.p
                    className="text-body-large"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.16, ease }}
                    style={{ maxWidth: '580px', margin: '0 auto var(--space-48)' }}
                >
                    The headless commerce engine built for teams who care about craft.
                    Deploy sub-second experiences worldwide without losing control.
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.24, ease }}
                    style={{ display: 'flex', gap: 'var(--space-24)', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}
                >
                    <button className="btn-primary" style={{ fontSize: '1.05rem' }}>
                        Get Started <FiArrowRight className="arrow" />
                    </button>
                    <a href="#features" style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        textDecoration: 'none',
                        transition: 'color 0.2s ease'
                    }}
                    onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                    onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                    >
                        Read the Docs
                    </a>
                </motion.div>
            </div>

            {/* ──────── PRODUCT MOCKUP ──────── */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease }}
                className="container"
                style={{ marginTop: 'var(--space-80)', position: 'relative', zIndex: 1 }}
            >
                {/* Glow behind the mockup */}
                <div style={{
                    position: 'absolute',
                    bottom: '-30%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80%',
                    height: '300px',
                    background: 'radial-gradient(ellipse, rgba(99, 102, 241, 0.10) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    pointerEvents: 'none',
                    zIndex: 0
                }} />

                <div className="glass-surface" style={{
                    padding: 'var(--space-16)',
                    position: 'relative',
                    borderRadius: 'var(--radius-2xl)',
                    border: '1px solid var(--border-highlight)',
                    overflow: 'hidden'
                }}>
                    {/* Window Controls */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-8)',
                        padding: 'var(--space-8) var(--space-12)',
                        marginBottom: 'var(--space-16)'
                    }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ed6a5e' }} />
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f4bf4f' }} />
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#61c554' }} />
                        <div style={{
                            marginLeft: 'auto',
                            fontSize: '0.7rem',
                            color: 'var(--text-tertiary)',
                            fontWeight: 500,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase'
                        }}>
                            Tiswa Dashboard — Production
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--space-16)', minHeight: '380px' }}>
                        {/* Sidebar */}
                        <div className="dashboard-sidebar" style={{
                            width: '200px',
                            background: 'var(--bg-surface-secondary)',
                            borderRadius: 'var(--radius-lg)',
                            padding: 'var(--space-16)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-8)',
                            flexShrink: 0
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-16)' }}>
                                <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: 'var(--accent-primary)' }} />
                                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Tiswa</span>
                            </div>

                            {[
                                { label: 'Overview', active: true },
                                { label: 'Analytics' },
                                { label: 'Products' },
                                { label: 'Orders' },
                                { label: 'Customers' },
                                { label: 'Settings' }
                            ].map((item, i) => (
                                <div key={i} style={{
                                    padding: 'var(--space-8) var(--space-12)',
                                    borderRadius: 'var(--radius-sm)',
                                    fontSize: '0.8rem',
                                    color: item.active ? 'var(--text-primary)' : 'var(--text-tertiary)',
                                    background: item.active ? 'var(--bg-glass-heavy)' : 'transparent',
                                    fontWeight: item.active ? 500 : 400,
                                    cursor: 'default'
                                }}>
                                    {item.label}
                                </div>
                            ))}
                        </div>

                        {/* Main Dashboard Content */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', minWidth: 0 }}>
                            {/* Top Row: Stats */}
                            <div className="dashboard-stats-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                                gap: 'var(--space-12)'
                            }}>
                                {[
                                    { icon: <FiActivity size={14} />, label: 'Revenue (7d)', value: '$142,500', change: '+24.5%', up: true },
                                    { icon: <FiGlobe size={14} />, label: 'Latency p99', value: '18ms', change: 'Global Edge', up: true },
                                    { icon: <FiServer size={14} />, label: 'Uptime', value: '99.999%', change: 'All regions', up: true },
                                    { icon: <FiUsers size={14} />, label: 'Active Users', value: '12,847', change: '+8.2%', up: true }
                                ].map((stat, i) => (
                                    <div key={i} style={{
                                        background: 'var(--bg-surface-secondary)',
                                        padding: 'var(--space-16)',
                                        borderRadius: 'var(--radius-md)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 'var(--space-8)'
                                    }}>
                                        <div style={{
                                            fontSize: '0.7rem',
                                            color: 'var(--text-tertiary)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-4)'
                                        }}>
                                            {stat.icon} {stat.label}
                                        </div>
                                        <div style={{
                                            fontSize: '1.5rem',
                                            fontFamily: 'var(--font-display)',
                                            fontWeight: 700,
                                            letterSpacing: '-0.02em'
                                        }}>
                                            {stat.value}
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 500 }}>
                                            {stat.change}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom Row: Chart + Activity */}
                            <div className="dashboard-charts-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)', flex: 1 }}>
                                {/* Revenue Chart */}
                                <div style={{
                                    background: 'var(--bg-surface-secondary)',
                                    padding: 'var(--space-16)',
                                    borderRadius: 'var(--radius-md)',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)', fontWeight: 500 }}>Revenue Trend</div>
                                    <div style={{ flex: 1, minHeight: '100px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={revenueData}>
                                                <defs>
                                                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.25}/>
                                                        <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                                                    </linearGradient>
                                                </defs>
                                                <Area type="monotone" dataKey="v" stroke="var(--accent-primary)" strokeWidth={2} fill="url(#heroGrad)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* API Activity */}
                                <div style={{
                                    background: 'var(--bg-surface-secondary)',
                                    padding: 'var(--space-16)',
                                    borderRadius: 'var(--radius-md)',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)', fontWeight: 500 }}>API Requests</div>
                                    <div style={{ flex: 1, minHeight: '100px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={barData}>
                                                <Bar dataKey="v" fill="var(--accent-violet)" radius={[3, 3, 0, 0]} opacity={0.6} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Floating Utility Cards ── */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.9, ease }}
                    className="floating-card-left"
                    style={{
                        position: 'absolute',
                        bottom: '60px',
                        left: '-20px',
                        zIndex: 5,
                        background: 'var(--bg-surface-primary)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        border: '1px solid var(--border-highlight)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-16) var(--space-24)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-12)',
                        boxShadow: 'var(--shadow-heavy)'
                    }}
                >
                    <FiTrendingUp style={{ color: '#10b981' }} size={18} />
                    <div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Throughput</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>+24% <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 400 }}>this week</span></div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 1, ease }}
                    className="floating-card-right"
                    style={{
                        position: 'absolute',
                        top: '80px',
                        right: '-10px',
                        zIndex: 5,
                        background: 'var(--bg-surface-primary)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        border: '1px solid var(--border-highlight)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-12) var(--space-16)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-8)',
                        boxShadow: 'var(--shadow-heavy)'
                    }}
                >
                    <FiShield style={{ color: 'var(--accent-primary)' }} size={16} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-secondary)' }}>SOC 2 Compliant</span>
                </motion.div>
            </motion.div>
        </section>
    );
}
