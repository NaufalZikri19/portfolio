import React, { useRef } from 'react';
import { Link } from '@inertiajs/react';
import { motion, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    fullWidth?: boolean;
    href?: string;
    onClick?: (e: React.MouseEvent) => void;
    strength?: number;
    target?: string;
    rel?: string;
    type?: 'button' | 'submit' | 'reset';
    ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    className = '',
    fullWidth = false,
    href,
    onClick,
    strength = 0.22,
    target,
    rel,
    type = 'button',
    ariaLabel,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { stiffness: 180, damping: 14, mass: 0.1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || !ref.current) return;
        // Don't apply magnetic effect on coarse/touch pointers
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        // Cap maximum magnetic displacement to 9px for subtlety
        const maxOffset = 9;
        const clampedX = Math.max(-maxOffset, Math.min(maxOffset, distanceX * strength));
        const clampedY = Math.max(-maxOffset, Math.min(maxOffset, distanceY * strength));

        x.set(clampedX);
        y.set(clampedY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const widthClasses = fullWidth ? 'block w-full sm:inline-block sm:w-auto' : 'inline-block';
    const focusClasses =
        'rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf8]';

    const content = (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                x: shouldReduceMotion ? 0 : springX,
                y: shouldReduceMotion ? 0 : springY,
            }}
            className={widthClasses}
        >
            {children}
        </motion.div>
    );

    if (href) {
        const isInternalInertiaRoute = href.startsWith('/') && !target;
        if (isInternalInertiaRoute) {
            return (
                <Link
                    href={href}
                    onClick={onClick}
                    aria-label={ariaLabel}
                    className={`${widthClasses} ${focusClasses} ${className}`}
                >
                    {content}
                </Link>
            );
        }

        return (
            <a
                href={href}
                onClick={onClick}
                target={target}
                rel={rel}
                aria-label={ariaLabel}
                className={`${widthClasses} ${focusClasses} ${className}`}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            className={`${widthClasses} ${focusClasses} ${className}`}
        >
            {content}
        </button>
    );
};
