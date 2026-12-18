import React, { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useReducedMotion } from 'framer-motion';

interface SmoothScrollProps {
    children: React.ReactNode;
}

const InitialScrollGuard: React.FC = () => {
    const lenis = useLenis();
    const didRunRef = useRef(false);

    useEffect(() => {
        if (didRunRef.current) return;
        if (typeof window === 'undefined') return;

        if (!window.location.hash) {
            window.scrollTo(0, 0);
            if (lenis) {
                lenis.scrollTo(0, { immediate: true });
                didRunRef.current = true;
            }
        } else {
            didRunRef.current = true;
        }
    }, [lenis]);

    return null;
};

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    if (shouldReduceMotion) {
        return (
            <>
                <InitialScrollGuard />
                {children}
            </>
        );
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
            <InitialScrollGuard />
            {children}
        </ReactLenis>
    );
};
