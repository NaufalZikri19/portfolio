import React from 'react';
import { ReactLenis } from 'lenis/react';

interface SmoothScrollProps {
    children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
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
