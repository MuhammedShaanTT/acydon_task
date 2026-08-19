import { motion } from 'framer-motion';
import { FiCommand, FiActivity, FiCpu } from 'react-icons/fi';
import ScrollReveal from '../ScrollReveal';

const features = [
    {
        icon: <FiCommand size={24} />,
        title: "Intelligent Workflow",
        desc: "Automate repetitive steps without losing control. Build custom logic directly into the dashboard."
    },
    {
        icon: <FiActivity size={24} />,
        title: "Real-Time Insights",
        desc: "Understand what's happening without digging through endless data. Streaming analytics out of the box."
    },
    {
        icon: <FiCpu size={24} />,
        title: "Built for Speed",
        desc: "A focused interface designed to keep you moving. Keyboard shortcuts for every major action."
    }
];

export default function Features() {
    return (
        <section className="container" id="features" style={{ padding: '4rem 2rem 10rem' }}>
            <ScrollReveal>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1rem' }}>
                        Designed for <span className="text-gradient">precision</span>.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                        Every detail of Tiswa has been engineered to reduce friction and amplify your workflow.
                    </p>
                </div>
            </ScrollReveal>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {features.map((feature, idx) => (
                    <ScrollReveal key={idx} delay={idx * 0.15}>
                        <motion.div 
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="glass-panel" 
                            style={{ 
                                padding: '2.5rem',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.5rem',
                                border: '1px solid var(--border-subtle)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Hover subtle glow effect using CSS in a real app, but simplified here */}
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'var(--bg-glass-heavy)',
                                border: '1px solid var(--border-highlight)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--text-primary)'
                            }}>
                                {feature.icon}
                            </div>
                            
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                    {feature.desc}
                                </p>
                            </div>
                            
                            {/* Decorative line demonstrating the feature visually (abstract) */}
                            <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                                <div style={{ height: '2px', width: '100%', background: 'var(--bg-surface)', borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
                                    <motion.div 
                                        animate={{ x: ['-100%', '200%'] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: idx * 0.5 }}
                                        style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '40%', background: 'var(--accent-primary)', opacity: 0.5 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
