import React from 'react';
import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'framer-motion';

interface SmoothScrollProps {
    children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    if (shouldReduceMotion) {
        return <>{children}</>;
    }

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.08,
                duration: 1.2,
                smoothWheel: true,
                wheelMultiplier: 0.9,
                touchMultiplier: 1.5,
                prevent: (node) => node.classList?.contains('prevent-lenis'),
            }}
        >
            {children}
        </ReactLenis>
    );
};
