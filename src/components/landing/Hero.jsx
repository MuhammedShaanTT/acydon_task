import { motion } from 'framer-motion';
import { FiArrowRight, FiActivity, FiGlobe, FiLock, FiServer } from 'react-icons/fi';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const data = [
  { revenue: 4000 }, { revenue: 5200 }, { revenue: 7800 },
  { revenue: 6100 }, { revenue: 8900 }, { revenue: 11200 },
  { revenue: 14500 }
];

export default function Hero() {
    return (
        <section style={{ 
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '8rem 2rem 4rem',
            position: 'relative'
        }}>
            {/* Ambient Lighting specific to Hero */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '600px',
                height: '400px',
                background: 'radial-gradient(ellipse, var(--accent-violet-glow) 0%, transparent 70%)',
                filter: 'blur(80px)',
                zIndex: -1,
                opacity: 0.8,
                pointerEvents: 'none'
            }} />

            <div className="container" style={{ textAlign: 'center', maxWidth: '1000px', zIndex: 1 }}>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="glass-pill" style={{ marginBottom: '2rem' }}>
                        The Modern Way to Scale
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 style={{ 
                        fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.05
                    }}>
                        Turn complex work into<br />
                        <span className="text-gradient">beautifully simple</span> scale.
                    </h1>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <p style={{
                        fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 3rem',
                        lineHeight: 1.6
                    }}>
                        The headless commerce engine built for teams who care about craft. 
                        Deploy sub-second shopping experiences worldwide without losing control.
                    </p>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
                        <button className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                            Get Started <FiArrowRight />
                        </button>
                        <a href="#features" style={{ 
                            color: 'var(--text-secondary)', 
                            fontSize: '0.9rem', 
                            fontWeight: 500,
                            textDecoration: 'none',
                            marginLeft: '1rem',
                            transition: 'color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                        onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                        >
                            Read the Docs
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Product Mockup */}
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="container"
                style={{ marginTop: '5rem' }}
            >
                <div className="glass-panel" style={{ 
                    padding: '1rem', 
                    position: 'relative',
                    boxShadow: 'var(--shadow-float)',
                    border: '1px solid rgba(255,255,255,0.08)'
                }}>
                    {/* Mockup Header (Window Controls) */}
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', padding: '0.5rem 1rem' }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ed6a5e' }} />
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f4bf4f' }} />
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#61c554' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', padding: '0 1rem 1rem' }}>
                        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiActivity /> Revenue (7d)
                            </div>
                            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>$142,500</div>
                            <div style={{ height: '60px', marginTop: '1rem' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Area type="monotone" dataKey="revenue" stroke="var(--accent-primary)" strokeWidth={2} fill="url(#colorRev)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiGlobe /> Latency p99
                            </div>
                            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>18<span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>ms</span></div>
                            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#10b981' }}>Global Edge Network Active</div>
                        </div>

                        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiServer /> Uptime
                            </div>
                            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>99.999%</div>
                            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Zero-downtime deploys</div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
