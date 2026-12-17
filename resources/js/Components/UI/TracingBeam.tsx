import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface TracingBeamProps {
    children: React.ReactNode;
    className?: string;
}

export const TracingBeam: React.FC<TracingBeamProps> = ({ children, className = '' }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 80%', 'end 50%'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 400,
        damping: 40,
        restDelta: 0.001,
    });

    const lineHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
    const dotOpacity = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0.8]);

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            {/* Desktop tracing beam track */}
            <div className="absolute left-0 top-3 bottom-3 hidden md:block w-px">
                {/* Background track line */}
                <div className="absolute inset-0 w-px bg-[#1c202a]" />

                {/* Animated beam gradient line */}
                <motion.div
                    className="absolute top-0 left-0 w-px origin-top bg-gradient-to-b from-accent via-accent/70 to-accent/20"
                    style={{ height: shouldReduceMotion ? '100%' : lineHeight }}
                />

                {/* Leading glowing dot */}
                {!shouldReduceMotion && (
                    <motion.div
                        className="absolute -left-[3px] w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(155,184,255,0.8)]"
                        style={{
                            top: lineHeight,
                            opacity: dotOpacity,
                        }}
                    />
                )}
            </div>

            {/* Content area with left padding for desktop beam */}
            <div className="md:pl-8">
                {children}
            </div>
        </div>
    );
};
