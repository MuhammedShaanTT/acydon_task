import { motion } from 'framer-motion';
import { FiCheckCircle, FiZap, FiBox } from 'react-icons/fi';
import ScrollReveal from '../ScrollReveal';

export default function ProductShowcase() {
    return (
        <section className="container" style={{ padding: '8rem 2rem' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '4rem',
                alignItems: 'center'
            }}>
                {/* Left: Large Interactive Product Interface */}
                <ScrollReveal direction="right">
                    <div className="glass-panel" style={{ padding: '1rem', position: 'relative', height: '100%', minHeight: '500px' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', padding: '0.5rem' }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--border-highlight)' }} />
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--border-highlight)' }} />
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--border-highlight)' }} />
                        </div>
                        
                        <div style={{ display: 'flex', gap: '1rem', height: 'calc(100% - 40px)' }}>
                            {/* Sidebar Mockup */}
                            <div style={{ width: '80px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', alignItems: 'center' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-primary)', marginBottom: '2rem' }} />
                                {[1,2,3,4].map(i => (
                                    <div key={i} style={{ width: '24px', height: '24px', borderRadius: '6px', background: 'var(--border-highlight)', opacity: i === 1 ? 1 : 0.4 }} />
                                ))}
                            </div>
                            
                            {/* Main Content Area Mockup */}
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ background: 'var(--bg-surface)', height: '120px', borderRadius: 'var(--radius-md)', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ width: '40%', height: '16px', background: 'var(--text-primary)', borderRadius: '4px', marginBottom: '0.5rem' }} />
                                    <div style={{ width: '60%', height: '12px', background: 'var(--text-tertiary)', borderRadius: '4px' }} />
                                    <motion.div 
                                        animate={{ y: [0, -10, 0] }} 
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        style={{ position: 'absolute', right: '1.5rem', bottom: '1.5rem', background: 'var(--accent-glow)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', fontSize: '0.75rem', fontWeight: 600 }}
                                    >
                                        Active Instance
                                    </motion.div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', flex: 1 }}>
                                    <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
                                        <div style={{ width: '50%', height: '12px', background: 'var(--text-tertiary)', borderRadius: '4px', marginBottom: '1rem' }} />
                                        <div style={{ width: '100%', height: '6px', background: 'var(--border-highlight)', borderRadius: '3px', marginBottom: '0.5rem' }} />
                                        <div style={{ width: '80%', height: '6px', background: 'var(--border-highlight)', borderRadius: '3px', marginBottom: '0.5rem' }} />
                                        <div style={{ width: '90%', height: '6px', background: 'var(--border-highlight)', borderRadius: '3px' }} />
                                    </div>
                                    <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <motion.div 
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                            style={{ width: '60px', height: '60px', borderRadius: '50%', border: '4px solid var(--border-highlight)', borderTopColor: 'var(--accent-violet)' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Right: Content */}
                <ScrollReveal direction="left">
                    <div>
                        <div className="glass-pill" style={{ marginBottom: '1.5rem' }}>
                            Visual Architecture
                        </div>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>
                            Unify your entire <br />commerce stack.
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                            Manage inventory, process global payments, and orchestrate fulfillment from a single, beautifully designed command center.
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
                            {[
                                { icon: <FiZap />, text: "Real-time edge synchronization" },
                                { icon: <FiBox />, text: "Automated inventory routing" },
                                { icon: <FiCheckCircle />, text: "Zero-configuration deployments" }
                            ].map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-violet)' }}>
                                        {feature.icon}
                                    </div>
                                    {feature.text}
                                </div>
                            ))}
                        </div>

                        <button className="btn-primary" style={{ padding: '0.8rem 2rem' }}>
                            Explore Platform
                        </button>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
