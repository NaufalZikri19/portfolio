import React from 'react';

interface BrandLogoProps {
    size?: number;
    className?: string;
}

/**
 * Architectural geometric "NZ" monogram mark for Naufal Zikri Hilmy.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 24, className = '' }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`shrink-0 ${className}`}
        >
            <rect
                x="0.75"
                y="0.75"
                width="26.5"
                height="26.5"
                rx="6.25"
                fill="#111318"
                stroke="#111318"
                strokeWidth="1.5"
            />
            {/* Geometric "N" */}
            <path
                d="M6.75 18.75V9.25L12.75 18.75V9.25"
                stroke="#FFFFFF"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Geometric "Z" */}
            <path
                d="M15.25 9.25H21.25L15.25 18.75H21.25"
                stroke="#FFFFFF"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Subtle cobalt system-node accent */}
            <circle cx="22.75" cy="5.5" r="1.35" fill="#60A5FA" />
        </svg>
    );
};
