import { motion } from 'framer-motion';
import { FiCommand, FiActivity, FiCpu } from 'react-icons/fi';
import ScrollReveal from '../ScrollReveal';

const features = [
    {
        icon: <FiCommand size={24} />,
        title: 'Intelligent Workflow',
        desc: 'Automate repetitive steps without losing control. Build custom logic directly into the orchestration layer.',
        isHero: true
    },
    {
        icon: <FiActivity size={22} />,
        title: 'Real-Time Insights',
        desc: 'Understand what\'s happening without digging through endless data. Streaming analytics out of the box.'
    },
    {
        icon: <FiCpu size={22} />,
        title: 'Built for Speed',
        desc: 'A focused interface designed to keep you moving. Keyboard shortcuts for every major action.'
    }
];

const ease = [0.16, 1, 0.3, 1];

export default function Features() {
    return (
        <section className="container" id="features" style={{
            paddingTop: 'var(--space-96)',
            paddingBottom: 'var(--space-160)'
        }}>
            <ScrollReveal>
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-80)' }}>
                    <h2 className="text-display-h2" style={{ marginBottom: 'var(--space-16)' }}>
                        Designed for <span className="text-gradient-subtle">precision</span>.
                    </h2>
                    <p className="text-body-large" style={{ maxWidth: '560px', margin: '0 auto' }}>
                        Every detail of Tiswa has been engineered to reduce friction and amplify your workflow.
                    </p>
                </div>
            </ScrollReveal>

            {/* Hero Feature — full width, editorial */}
            <ScrollReveal>
                <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, ease }}
                    className="glass-surface feature-card-hero"
                    style={{
                        padding: 'var(--space-48)',
                        marginBottom: 'var(--space-24)',
                        borderRadius: 'var(--radius-2xl)',
                        border: '1px solid var(--border-subtle)',
                        display: 'grid',
                        gridTemplateColumns: '1fr 1.2fr',
                        gap: 'var(--space-48)',
                        alignItems: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'border-color 0.3s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--border-intense)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                >
                    <div>
                        <div className="glass-icon-container" style={{ marginBottom: 'var(--space-24)' }}>
                            {features[0].icon}
                        </div>
                        <h3 className="text-display-h3" style={{ marginBottom: 'var(--space-12)' }}>
                            {features[0].title}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1rem', maxWidth: '380px' }}>
                            {features[0].desc}
                        </p>
                    </div>

                    {/* Abstract Visual: Workflow Pipeline */}
                    <div style={{
                        background: 'var(--bg-surface-secondary)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-32)',
                        position: 'relative',
                        minHeight: '220px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 'var(--space-16)'
                    }}>
                        {['Inventory Check', 'Payment Processing', 'Fulfillment'].map((step, i) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-12)'
                            }}>
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                                    style={{
                                        width: 8, height: 8,
                                        borderRadius: '50%',
                                        background: i === 0 ? '#10b981' : i === 1 ? 'var(--accent-primary)' : 'var(--accent-violet)',
                                        flexShrink: 0
                                    }}
                                />
                                <div style={{
                                    flex: 1,
                                    height: '40px',
                                    background: 'var(--bg-glass-heavy)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: 'var(--radius-sm)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '0 var(--space-16)',
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)',
                                    fontWeight: 500
                                }}>
                                    {step}
                                    <span style={{
                                        marginLeft: 'auto',
                                        fontSize: '0.7rem',
                                        color: i === 0 ? '#10b981' : 'var(--text-tertiary)',
                                        fontWeight: 500
                                    }}>
                                        {i === 0 ? 'Complete' : i === 1 ? 'In Progress' : 'Queued'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {/* Progress line shimmer */}
                        <div style={{ height: '2px', width: '100%', background: 'var(--bg-surface-secondary)', borderRadius: '2px', position: 'relative', overflow: 'hidden', marginTop: 'var(--space-8)' }}>
                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '30%', background: 'var(--accent-primary)', opacity: 0.4 }}
                            />
                        </div>
                    </div>
                </motion.div>
            </ScrollReveal>

            {/* Secondary Feature Cards — 2 columns */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--space-24)'
            }}>
                {features.slice(1).map((feature, idx) => (
                    <ScrollReveal key={idx} delay={idx * 0.12}>
                        <motion.div
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.35, ease }}
                            className="glass-surface"
                            style={{
                                padding: 'var(--space-32)',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--space-16)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: 'var(--radius-xl)',
                                transition: 'border-color 0.3s ease'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--border-intense)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                        >
                            <div className="glass-icon-container">
                                {feature.icon}
                            </div>

                            <div>
                                <h3 className="text-display-h3" style={{ fontSize: '1.3rem', marginBottom: 'var(--space-8)' }}>
                                    {feature.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                    {feature.desc}
                                </p>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
