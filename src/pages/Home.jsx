import { useState, useEffect } from 'react';
import { PageTransition } from '../components/PageTransition';
import Hero from '../components/landing/Hero';
import ProductShowcase from '../components/landing/ProductShowcase';
import Features from '../components/landing/Features';
import './Landing.css';

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function Home() {
    const [konamiIndex, setKonamiIndex] = useState(0);
    const [isEasterEggActive, setIsEasterEggActive] = useState(false);

    // Konami code implementation (Easter Egg)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === KONAMI_CODE[konamiIndex]) {
                if (konamiIndex === KONAMI_CODE.length - 1) {
                    setIsEasterEggActive(true);
                    setKonamiIndex(0);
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
            <div className={`landing-wrapper ${isEasterEggActive ? 'konami-active' : ''}`}>
                <div className="ambient-background" />
                <div className="noise-overlay" />
                
                <main>
                    <Hero />
                    <ProductShowcase />
                    <Features />
                </main>
            </div>
        </PageTransition>
    );
}
