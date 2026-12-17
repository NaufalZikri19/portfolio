import React, { useRef, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';

interface InteractiveGridProps {
    className?: string;
    gridSize?: number;
    glowSize?: number;
}

export const InteractiveGrid: React.FC<InteractiveGridProps> = ({
    className = '',
    gridSize = 48,
    glowSize = 450,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());
    const mouseX = useMotionValue(-1000);
    const mouseY = useMotionValue(-1000);

    useEffect(() => {
        if (shouldReduceMotion) return;

        const handleMouseMove = (e: MouseEvent) => {
            if (window.matchMedia('(pointer: coarse)').matches) return;
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            mouseX.set(e.clientX - rect.left);
            mouseY.set(e.clientY - rect.top);
        };

        const handleMouseLeave = () => {
            mouseX.set(-1000);
            mouseY.set(-1000);
        };

        const container = containerRef.current;
        if (container) {
            window.addEventListener('mousemove', handleMouseMove, { passive: true });
            document.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [mouseX, mouseY, shouldReduceMotion]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        >
            {/* Base subtle grid */}
            <svg
                className="absolute inset-0 h-full w-full stroke-white/[0.04] [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id="base-grid-pattern"
                        width={gridSize}
                        height={gridSize}
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d={`M.5 ${gridSize}V.5H${gridSize}`}
                            fill="none"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" strokeWidth={0} fill="url(#base-grid-pattern)" />
            </svg>

            {/* Interactive illuminated grid following cursor (desktop only, respects reduced motion) */}
            {!shouldReduceMotion && (
                <motion.div
                    className="hidden md:block absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)]"
                style={{
                    WebkitMaskImage: useMotionTemplate`radial-gradient(${glowSize}px circle at ${mouseX}px ${mouseY}px, white, transparent 75%)`,
                    maskImage: useMotionTemplate`radial-gradient(${glowSize}px circle at ${mouseX}px ${mouseY}px, white, transparent 75%)`,
                }}
            >
                <svg
                    className="h-full w-full stroke-accent/25"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern
                            id="glow-grid-pattern"
                            width={gridSize}
                            height={gridSize}
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d={`M.5 ${gridSize}V.5H${gridSize}`}
                                fill="none"
                                strokeWidth="1"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" strokeWidth={0} fill="url(#glow-grid-pattern)" />
                </svg>
            </motion.div>
            )}
        </div>
    );
};
