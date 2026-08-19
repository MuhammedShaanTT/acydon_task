import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { FiArrowRight, FiActivity, FiServer, FiLock, FiGlobe, FiCode, FiZap } from 'react-icons/fi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PageTransition } from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import './Landing.css';

// Mock data for the dashboard chart
const data = [
  { name: 'Mon', revenue: 4000, orders: 240 },
  { name: 'Tue', revenue: 5200, orders: 310 },
  { name: 'Wed', revenue: 7800, orders: 420 },
  { name: 'Thu', revenue: 6100, orders: 380 },
  { name: 'Fri', revenue: 8900, orders: 510 },
  { name: 'Sat', revenue: 11200, orders: 630 },
  { name: 'Sun', revenue: 14500, orders: 810 },
];

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function Home() {
    const navigate = useNavigate();
    const [konamiIndex, setKonamiIndex] = useState(0);
    const [isEasterEggActive, setIsEasterEggActive] = useState(false);

    // Konami code implementation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === KONAMI_CODE[konamiIndex]) {
                if (konamiIndex === KONAMI_CODE.length - 1) {
                    setIsEasterEggActive(true);
                    setKonamiIndex(0);
                    // Reset after 5 seconds
                    setTimeout(() => setIsEasterEggActive(false), 5000);
                } else {
                    setKonamiIndex(prev => prev + 1);
                }
            } else {
                setKonamiIndex(0);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [konamiIndex]);

    return (
        <PageTransition>
            <div className={`landing-page ${isEasterEggActive ? 'konami-active' : ''}`}>
                
                {/* ─── HERO SECTION ─── */}
                <section className="hero-section">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="hero-badge">
                            <FiZap /> Shopverse 2.0 is Here
                        </div>
                        <h1 className="hero-title">Commerce without<br/>constraints.</h1>
                        <p className="hero-subtitle">
                            The headless commerce engine built for teams who care about craft. 
                            Scale infinitely, integrate seamlessly, and deploy sub-second shopping experiences worldwide.
                        </p>
                        
                        <div className="hero-cta-group">
                            <button className="btn-primary-large" onClick={() => navigate('/register')}>
                                Start Building <FiArrowRight />
                            </button>
                            <button className="btn-secondary-large" onClick={() => document.getElementById('demo').scrollIntoView({ behavior: 'smooth' })}>
                                View Platform
                            </button>
                        </div>
                    </motion.div>
                </section>

                {/* ─── PRODUCT DEMO SECTION ─── */}
                <section id="demo" className="product-demo-section">
                    <ScrollReveal>
                        <div className="demo-header">
                            <h2>Real-time performance.</h2>
                            <p>Command your storefront with absolute precision.</p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="dashboard-mockup">
                            <div className="dashboard-grid">
                                <motion.div className="stat-card" whileHover={{ scale: 1.02 }}>
                                    <div className="stat-title"><FiActivity /> Total Revenue (7d)</div>
                                    <div className="stat-value">$57,700 <span className="stat-change">+24%</span></div>
                                </motion.div>
                                <motion.div className="stat-card" whileHover={{ scale: 1.02 }}>
                                    <div className="stat-title"><FiGlobe /> Global Latency</div>
                                    <div className="stat-value">24ms <span className="stat-change" style={{color: 'var(--text-muted)'}}>p99</span></div>
                                </motion.div>
                                <motion.div className="stat-card" whileHover={{ scale: 1.02 }}>
                                    <div className="stat-title"><FiLock /> API Requests</div>
                                    <div className="stat-value">1.4M <span className="stat-change">+12%</span></div>
                                </motion.div>
                                <motion.div className="stat-card" whileHover={{ scale: 1.02 }}>
                                    <div className="stat-title"><FiServer /> Uptime</div>
                                    <div className="stat-value">99.99% <span className="stat-change">SLA</span></div>
                                </motion.div>
                            </div>

                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--accent-gold)" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="var(--accent-gold)" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="var(--border-hover)" tick={{fill: 'var(--text-muted)'}} />
                                        <YAxis stroke="var(--border-hover)" tick={{fill: 'var(--text-muted)'}} />
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: 'var(--bg-modal)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                            itemStyle={{ color: 'var(--text-primary)' }}
                                        />
                                        <Area type="monotone" dataKey="revenue" stroke="var(--accent-gold)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </ScrollReveal>
                </section>

                {/* ─── FEATURES GRID ─── */}
                <section className="product-demo-section" style={{ paddingTop: '2rem' }}>
                    <ScrollReveal>
                        <div className="demo-header" style={{ marginBottom: '3rem' }}>
                            <h2>Engineered for scale.</h2>
                        </div>
                    </ScrollReveal>
                    
                    <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        <ScrollReveal delay={0.1}>
                            <div className="stat-card">
                                <div className="stat-title"><FiCode /> GraphQL API</div>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
                                    Query exactly what you need. Our edge-cached GraphQL API delivers sub-50ms responses globally.
                                </p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="stat-card">
                                <div className="stat-title"><FiGlobe /> Edge Deployment</div>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
                                    Deploy your storefront to the edge automatically. Zero configuration required for global scale.
                                </p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.3}>
                            <div className="stat-card">
                                <div className="stat-title"><FiLock /> Enterprise Security</div>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
                                    SOC2 compliant, native DDoS protection, and end-to-end encryption for all transactions.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <div style={{ height: '4rem' }}></div>
            </div>
        </PageTransition>
    );
}
