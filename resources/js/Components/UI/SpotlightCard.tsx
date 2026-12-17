import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    spotlightColor?: string;
    spotlightSize?: number;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
    children,
    className = '',
    spotlightColor = 'rgba(155, 184, 255, 0.18)',
    spotlightSize = 320,
    ...props
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());
    const mouseX = useMotionValue(-1000);
    const mouseY = useMotionValue(-1000);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
        mouseX.set(-1000);
        mouseY.set(-1000);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`group relative rounded-xl border border-[#1c202a] bg-[#0f1117] transition-colors duration-300 hover:border-[#282d3b] motion-reduce:transition-none ${className}`}
            {...props}
        >
            {/* Spotlight border glow layer (only on pointer hover devices & when motion is allowed) */}
            {!shouldReduceMotion && (
                <>
                    <motion.div
                        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
                        style={{
                            background: useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`,
                            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            maskComposite: 'exclude',
                            WebkitMaskComposite: 'xor',
                            padding: '1px',
                        }}
                    />

                    {/* Subtle inner radial glow (only on pointer hover devices) */}
                    <motion.div
                        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
                        style={{
                            background: useMotionTemplate`radial-gradient(${spotlightSize * 0.8}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor.replace('0.18', '0.04')}, transparent 80%)`,
                        }}
                    />
                </>
            )}

            {/* Content */}
            <div className="relative z-10 h-full w-full">
                {children}
            </div>
        </div>
    );
};
