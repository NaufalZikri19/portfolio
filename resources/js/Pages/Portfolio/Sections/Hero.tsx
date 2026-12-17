import React, { useRef } from 'react';
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import { InteractiveGrid, MagneticButton } from '@/Components/UI';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface HeroPortraitProps {
    heroRef: React.RefObject<HTMLElement | null>;
    shouldReduceMotion: boolean;
}

const HeroPortrait: React.FC<HeroPortraitProps> = ({ heroRef, shouldReduceMotion }) => {
    const sensorRef = useRef<HTMLDivElement>(null);

    // Subtle scroll-driven depth separation as user scrolls past the hero
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const scrollGlowY = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [0, 12]
    );
    const scrollSubjectY = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [0, 22]
    );

    // 2-layer cursor parallax (desktop fine pointer only)
    const rawParallaxX = useMotionValue(0);
    const rawParallaxY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 22, mass: 0.25 };
    const parallaxX = useSpring(rawParallaxX, springConfig);
    const parallaxY = useSpring(rawParallaxY, springConfig);

    // Background ambient shifts slightly opposite to foreground subject for studio depth
    const glowX = useTransform(parallaxX, (v) => -v * 1.8);
    const glowY = useTransform(parallaxY, (v) => -v * 1.6);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
        if (!sensorRef.current) return;

        const rect = sensorRef.current.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;

        // Normalized [-0.5, 0.5] mapped to bounded ±4.5px / ±3.5px subject drift
        const nx = relX / rect.width - 0.5;
        const ny = relY / rect.height - 0.5;
        rawParallaxX.set(nx * 9);
        rawParallaxY.set(ny * 7);
    };

    const handleMouseLeave = () => {
        rawParallaxX.set(0);
        rawParallaxY.set(0);
    };

    return (
        <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end">
            {/* Stationary pointer sensor keeping hit target stable */}
            <div
                ref={sensorRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group relative w-full max-w-[19.5rem] sm:max-w-[22.5rem] lg:max-w-[24.5rem] aspect-[3/4]"
            >
                {/* Layer 1: Calm periwinkle ambient separation behind black suit */}
                <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.9, delay: 0.1 }}
                    style={{
                        x: shouldReduceMotion ? 0 : glowX,
                        y: shouldReduceMotion ? 0 : scrollGlowY,
                    }}
                    className="pointer-events-none absolute -inset-6 z-0"
                >
                    <motion.div
                        style={{ y: shouldReduceMotion ? 0 : glowY }}
                        className="h-full w-full rounded-full opacity-90 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100"
                    >
                        <div
                            className="h-full w-full"
                            style={{
                                background:
                                    'radial-gradient(58% 54% at 50% 42%, rgba(155, 184, 255, 0.16) 0%, rgba(155, 184, 255, 0.05) 48%, transparent 76%)',
                            }}
                        />
                    </motion.div>
                </motion.div>

                {/* Layer 2: Seamless borderless subject cutout */}
                <motion.figure
                    style={{
                        x: shouldReduceMotion ? 0 : parallaxX,
                        y: shouldReduceMotion ? 0 : scrollSubjectY,
                    }}
                    className="relative z-10 h-full w-full"
                >
                    <motion.div
                        style={{ y: shouldReduceMotion ? 0 : parallaxY }}
                        className="h-full w-full"
                    >
                        {/* Architectural curtain entrance */}
                        <motion.div
                            initial={
                                shouldReduceMotion
                                    ? { opacity: 0 }
                                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35, y: 14 }
                            }
                            animate={
                                shouldReduceMotion
                                    ? { opacity: 1 }
                                    : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }
                            }
                            transition={
                                shouldReduceMotion
                                    ? { duration: 0.25 }
                                    : { duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }
                            }
                            className="h-full w-full"
                        >
                            {/* Soft bottom edge fade into #08090c background */}
                            <div
                                className="h-full w-full"
                                style={{
                                    WebkitMaskImage:
                                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
                                    maskImage:
                                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
                                }}
                            >
                                <motion.img
                                    src="/images/Profile.png"
                                    alt="Potret Naufal Zikri Hilmy"
                                    initial={shouldReduceMotion ? false : { scale: 1.045 }}
                                    animate={{ scale: 1 }}
                                    transition={
                                        shouldReduceMotion
                                            ? { duration: 0 }
                                            : { duration: 0.95, delay: 0.12, ease: EASE_OUT_EXPO }
                                    }
                                    className="h-full w-full select-none object-cover object-top brightness-[0.94] contrast-[1.04] saturate-[0.96] drop-shadow-[0_22px_40px_rgba(0,0,0,0.65)] transition-[filter,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-[1.015] [@media(hover:hover)]:group-hover:brightness-[0.99] motion-reduce:transition-none motion-reduce:[@media(hover:hover)]:group-hover:scale-100"
                                    width="1086"
                                    height="1448"
                                    fetchPriority="high"
                                    decoding="async"
                                    draggable={false}
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.figure>
            </div>
        </div>
    );
};

interface HeroProps {
    cvUrl?: string | null;
}

export const Hero: React.FC<HeroProps> = ({ cvUrl }) => {
    const heroRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());

    const keyMetrics = [
        { value: '3.82 / 4.00', label: 'IPK S1 Sistem Informasi' },
        { value: 'BNSP CWDev', label: 'Sertifikasi Profesi Nasional' },
        { value: '2 Sistem Live', label: 'Odoo ERP & Laravel AI' },
    ];

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pb-10 pt-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-28 border-b border-[#1c202a]"
            aria-labelledby="hero-name"
        >
            {/* Vengence-inspired Interactive Ambient Grid */}
            <InteractiveGrid className="opacity-80" />

            <div className="relative z-10 mx-auto w-full max-w-[1200px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
                    {/* Left / Content Column (7 cols on desktop) */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                            shouldReduceMotion
                                ? { duration: 0.25 }
                                : { duration: 0.6, ease: EASE_OUT_EXPO }
                        }
                        className="lg:col-span-7 min-w-0 flex flex-col items-start text-left"
                    >
                        {/* Role Tag (calm solid dot per design system) */}
                        <div className="mb-4 inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-[#0f1117]/90 border border-[#1c202a] backdrop-blur-sm max-w-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 sm:mt-0 shrink-0" />
                            <span className="font-label-mono text-[11px] sm:text-xs text-on-surface-variant font-medium leading-snug">
                                Information Systems Graduate • Business &amp; System Analyst • ERP &amp; IT Operations
                            </span>
                        </div>

                        {/* Main Name Headline */}
                        <h1
                            id="hero-name"
                            className="mb-4 font-headline-md text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                        >
                            Naufal Zikri Hilmy
                        </h1>

                        {/* Brief Bio Narrative */}
                        <p className="mb-8 max-w-[48ch] font-body-md text-base sm:text-lg text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            Menerjemahkan kebutuhan operasional bisnis menjadi alur sistem terstruktur, basis data relasional,
                            konfigurasi Odoo ERP, dan dukungan operasional TI yang terukur ditopang latar belakang rekayasa
                            perangkat lunak.
                        </p>

                        {/* Actions with Magnetic spring physics */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                            <MagneticButton href="#contact" strength={0.25}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-on-accent transition-colors hover:bg-accent-hover cursor-pointer shadow-[0_0_20px_rgba(155,184,255,0.2)]">
                                    Hubungi Saya
                                </span>
                            </MagneticButton>
                            <MagneticButton href="#projects" strength={0.2}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#0f1117]/90 border border-[#1c202a] px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-white transition-colors hover:border-[#282d3b] hover:text-accent cursor-pointer backdrop-blur-sm">
                                    Lihat Proyek Live
                                </span>
                            </MagneticButton>
                            {cvUrl && (
                                <MagneticButton href={cvUrl} target="_blank" rel="noopener noreferrer" strength={0.18}>
                                    <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-transparent border border-[#282d3b] px-5 py-2.5 font-label-mono text-xs font-medium text-on-surface-variant transition-colors hover:border-accent/50 hover:text-white cursor-pointer">
                                        Unduh CV
                                    </span>
                                </MagneticButton>
                            )}
                        </div>

                        {/* Verified Key Proof Strip */}
                        <dl className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#1c202a]">
                            {keyMetrics.map(metric => (
                                <div key={metric.label} className="min-w-0">
                                    <dt className="font-label-mono text-xs text-on-surface-subtle">
                                        {metric.label}
                                    </dt>
                                    <dd className="font-headline-md font-bold text-base sm:text-lg text-white mt-0.5 tabular-nums">
                                        {metric.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </motion.div>

                    {/* Right / Portrait Column (5 cols on desktop) */}
                    <HeroPortrait heroRef={heroRef} shouldReduceMotion={shouldReduceMotion} />
                </div>
            </div>
        </section>
    );
};
