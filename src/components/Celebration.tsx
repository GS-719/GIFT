// components/Celebration.tsx
'use client';

import { useRef, forwardRef, useImperativeHandle } from 'react';
import gsap from 'gsap';
import { random } from 'gsap/all';
import '@/styles/celebration.css';

export interface CelebrationMethods {
    trigger: () => void;
}

const Celebration = forwardRef<CelebrationMethods>((props, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isBrowser = typeof window !== 'undefined';

    const createCelebration = () => {
        if (!isBrowser) return;

        const container = containerRef.current;
        if (!container) return;

        container.innerHTML = '';
        const particleCount = 1000;
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            Object.assign(particle.style, {
                position: 'absolute',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: colors[Math.floor(Math.random() * colors.length)]
            });

            container.appendChild(particle);

            gsap.set(particle, {
                x: random(0, window.innerWidth),
                y: random(-window.innerHeight, 0),
                scale: random(0.5, 1.5),
                opacity: 0
            });

            gsap.to(particle, {
                y: random(window.innerHeight * 0.5, window.innerHeight * 1.5),
                x: random(-100, 100, true),
                opacity: random(0.5, 1),
                rotation: random(-180, 180),
                duration: random(8, 10),
                delay: random(0, 1),
                ease: 'power2.out',
                onComplete: () => {
                    if (container.contains(particle)) {
                        container.removeChild(particle);
                    }
                }
            });
        }
    };

    useImperativeHandle(ref, () => ({
        trigger: createCelebration
    }));

    return (
        <div
            ref={containerRef}
            className='celebration'
        />
    );
});

Celebration.displayName = 'Celebration';

export default Celebration;