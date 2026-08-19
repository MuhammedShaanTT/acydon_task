import { motion } from 'framer-motion';
import { FiArrowRight, FiZap, FiBox, FiCheckCircle, FiLayers, FiTerminal } from 'react-icons/fi';
import ScrollReveal from '../ScrollReveal';

export default function ProductShowcase() {
    return (
        <section style={{ position: 'relative', paddingTop: 'var(--space-160)', paddingBottom: 'var(--space-160)' }}>
            {/* Section Ambient Glow */}
            <div style={{
                position: 'absolute',
                top: '40%',
                right: '-15%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 65%)',
                filter: 'blur(80px)',
                pointerEvents: 'none'
            }} />

            <div className="container showcase-grid" style={{
                display: 'grid',
                gridTemplateColumns: '1.4fr 1fr',
                gap: 'var(--space-80)',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Left: Dense Product Interface */}
                <ScrollReveal direction="right">
                    <div className="glass-surface" style={{
                        padding: 'var(--space-16)',
                        borderRadius: 'var(--radius-2xl)',
                        border: '1px solid var(--border-highlight)',
                        minHeight: '520px'
                    }}>
                        {/* Window chrome */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-12)', marginBottom: 'var(--space-12)' }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--border-intense)' }} />
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--border-intense)' }} />
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--border-intense)' }} />
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--space-12)', height: 'calc(100% - 48px)' }}>
                            {/* Mini Sidebar */}
                            <div style={{
                                width: '56px',
                                background: 'var(--bg-surface-secondary)',
                                borderRadius: 'var(--radius-md)',
                                padding: 'var(--space-12)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 'var(--space-12)',
                                flexShrink: 0
                            }}>
                                <div style={{ width: 24, height: 24, borderRadius: '6px', background: 'var(--accent-primary)', marginBottom: 'var(--space-16)' }} />
                                {[FiLayers, FiTerminal, FiBox, FiZap].map((Icon, i) => (
                                    <Icon key={i} size={16} style={{ color: i === 0 ? 'var(--text-primary)' : 'var(--text-tertiary)', opacity: i === 0 ? 1 : 0.4 }} />
                                ))}
                            </div>

                            {/* Content */}
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
                                {/* Header Card */}
                                <div style={{
                                    background: 'var(--bg-surface-secondary)',
                                    padding: 'var(--space-24)',
                                    borderRadius: 'var(--radius-md)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: '45%', height: '14px',
                                        background: 'var(--text-primary)', borderRadius: '4px',
                                        marginBottom: 'var(--space-8)', opacity: 0.9
                                    }} />
                                    <div style={{
                                        width: '70%', height: '10px',
                                        background: 'var(--text-tertiary)', borderRadius: '4px', opacity: 0.4
                                    }} />
                                    <motion.div
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                        style={{
                                            position: 'absolute',
                                            right: 'var(--space-16)',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'rgba(16, 185, 129, 0.1)',
                                            border: '1px solid rgba(16, 185, 129, 0.3)',
                                            padding: 'var(--space-4) var(--space-12)',
                                            borderRadius: '999px',
                                            color: '#10b981',
                                            fontSize: '0.7rem',
                                            fontWeight: 600
                                        }}
                                    >
                                        Active
                                    </motion.div>
                                </div>

                                {/* Content Grid */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)', flex: 1 }}>
                                    {/* Data Table */}
                                    <div style={{
                                        background: 'var(--bg-surface-secondary)',
                                        padding: 'var(--space-16)',
                                        borderRadius: 'var(--radius-md)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 'var(--space-8)'
                                    }}>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Events</div>
                                        {[80, 65, 90, 50, 75].map((w, i) => (
                                            <div key={i} style={{
                                                display: 'flex', gap: 'var(--space-8)', alignItems: 'center'
                                            }}>
                                                <div style={{ width: 4, height: 4, borderRadius: '50%', background: i < 2 ? '#10b981' : 'var(--text-tertiary)' }} />
                                                <div style={{ width: `${w}%`, height: '6px', background: 'var(--border-highlight)', borderRadius: '3px' }} />
                                            </div>
                                        ))}
                                    </div>
                                    {/* Deployment Status */}
                                    <div style={{
                                        background: 'var(--bg-surface-secondary)',
                                        padding: 'var(--space-16)',
                                        borderRadius: 'var(--radius-md)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Deploy Status</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', marginTop: 'var(--space-12)' }}>
                                            {['us-east-1', 'eu-west-1', 'ap-south-1'].map((region, i) => (
                                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                                                    <span style={{ color: 'var(--text-tertiary)' }}>{region}</span>
                                                    <span style={{ color: '#10b981', fontWeight: 500 }}>Live</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Right: Editorial Content */}
                <ScrollReveal direction="left">
                    <div>
                        <div className="glass-pill-eyebrow" style={{ marginBottom: 'var(--space-24)' }}>
                            Visual Architecture
                        </div>
                        <h2 className="text-display-h2" style={{ marginBottom: 'var(--space-24)' }}>
                            Unify your entire<br />commerce stack.
                        </h2>
                        <p className="text-body-large" style={{ marginBottom: 'var(--space-48)', maxWidth: '440px' }}>
                            Manage inventory, process global payments, and orchestrate fulfillment
                            from a single, beautifully designed command center.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', marginBottom: 'var(--space-48)' }}>
                            {[
                                { icon: <FiZap />, text: 'Real-time edge synchronization' },
                                { icon: <FiBox />, text: 'Automated inventory routing' },
                                { icon: <FiCheckCircle />, text: 'Zero-configuration deployments' }
                            ].map((feature, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-12)',
                                    color: 'var(--text-primary)',
                                    fontWeight: 500,
                                    fontSize: '0.95rem'
                                }}>
                                    <div className="glass-icon-container" style={{ width: '36px', height: '36px' }}>
                                        {feature.icon}
                                    </div>
                                    {feature.text}
                                </div>
                            ))}
                        </div>

                        <button className="btn-primary">
                            Explore Platform <FiArrowRight className="arrow" />
                        </button>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
