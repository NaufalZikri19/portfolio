import React, { useRef } from 'react';
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import { MagneticButton } from '@/Components/UI';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface HeroPortraitProps {
    heroRef: React.RefObject<HTMLElement | null>;
    shouldReduceMotion: boolean;
}

const HeroPortrait: React.FC<HeroPortraitProps> = ({ heroRef, shouldReduceMotion }) => {
    const sensorRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const scrollSubjectY = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [0, 16]
    );

    const rawParallaxX = useMotionValue(0);
    const rawParallaxY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 24, mass: 0.25 };
    const parallaxX = useSpring(rawParallaxX, springConfig);
    const parallaxY = useSpring(rawParallaxY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
        if (!sensorRef.current) return;

        const rect = sensorRef.current.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;

        const nx = relX / rect.width - 0.5;
        const ny = relY / rect.height - 0.5;
        rawParallaxX.set(nx * 7);
        rawParallaxY.set(ny * 5);
    };

    const handleMouseLeave = () => {
        rawParallaxX.set(0);
        rawParallaxY.set(0);
    };

    return (
        <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end">
            <div
                ref={sensorRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group relative w-full max-w-[17.5rem] sm:max-w-[20rem] lg:max-w-[22rem] aspect-[3/4]"
            >
                <motion.figure
                    style={{
                        x: shouldReduceMotion ? 0 : parallaxX,
                        y: shouldReduceMotion ? 0 : scrollSubjectY,
                    }}
                    className="relative h-full w-full rounded-2xl bg-[#f3f2ee] border border-[#e4e2dc] overflow-hidden"
                >
                    <motion.div
                        style={{ y: shouldReduceMotion ? 0 : parallaxY }}
                        className="h-full w-full"
                    >
                        <motion.img
                            src="/images/profile-frame.jpg"
                            alt="Potret Naufal Zikri Hilmy"
                            initial={
                                shouldReduceMotion
                                    ? { opacity: 0 }
                                    : { opacity: 0.35, y: 10, scale: 1.02 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={
                                shouldReduceMotion
                                    ? { duration: 0.25 }
                                    : { duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }
                            }
                            className="h-full w-full select-none object-cover object-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:[@media(hover:hover)]:group-hover:scale-100"
                            width="760"
                            height="1013"
                            fetchPriority="high"
                            decoding="async"
                            draggable={false}
                        />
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
        { value: '3,82 / 4,00', label: 'IPK S1 Sistem Informasi' },
        { value: 'BNSP CWDev', label: 'Sertifikasi Profesi Nasional' },
        { value: '2 Sistem Live', label: 'Odoo ERP & Laravel AI' },
    ];

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pb-12 pt-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24 border-b border-[#e4e2dc]"
            aria-labelledby="hero-name"
        >
            <div className="relative z-10 mx-auto w-full max-w-[1200px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
                    {/* Left / Editorial Identity Column */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                            shouldReduceMotion
                                ? { duration: 0.25 }
                                : { duration: 0.6, ease: EASE_OUT_EXPO }
                        }
                        className="lg:col-span-7 min-w-0 flex flex-col items-start text-left"
                    >
                        {/* Clean Role Line */}
                        <div className="mb-3.5 sm:mb-4 inline-flex items-start sm:items-center gap-2.5 max-w-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 sm:mt-0 shrink-0" />
                            <span className="font-label-mono text-xs text-on-surface-subtle font-medium leading-relaxed">
                                Information Systems Graduate • Business &amp; System Analyst • ERP &amp; IT Operations
                            </span>
                        </div>

                        {/* Main Name Headline */}
                        <h1
                            id="hero-name"
                            className="mb-4 sm:mb-5 font-headline-md text-3xl sm:text-5xl xl:text-6xl font-bold tracking-[-0.025em] text-[#111318] leading-[1.08] [text-wrap:balance]"
                        >
                            Naufal Zikri Hilmy
                        </h1>

                        {/* Brief Bio Narrative */}
                        <p className="mb-7 sm:mb-8 max-w-[50ch] font-body-md text-[15px] sm:text-lg text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            Menerjemahkan kebutuhan operasional bisnis menjadi alur sistem terstruktur, basis data relasional,
                            konfigurasi Odoo ERP, dan dukungan operasional TI yang terukur, ditopang latar belakang rekayasa
                            perangkat lunak.
                        </p>

                        {/* Editorial Actions */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-9">
                            <MagneticButton href="#contact" strength={0.2}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#111318] px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-white transition-colors hover:bg-accent cursor-pointer">
                                    Hubungi Saya
                                </span>
                            </MagneticButton>
                            <MagneticButton href="#projects" strength={0.18}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-white border border-[#e4e2dc] px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-[#111318] transition-colors hover:border-[#cbc7be] hover:text-accent cursor-pointer">
                                    Lihat Proyek Live
                                </span>
                            </MagneticButton>
                            {cvUrl && (
                                <a
                                    href={cvUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] inline-flex items-center justify-center px-3 py-2 font-label-mono text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover transition-colors"
                                >
                                    Unduh CV
                                </a>
                            )}
                        </div>

                        {/* Verified Key Proof Strip (clean compact rows on mobile, 3-col on sm+) */}
                        <dl className="w-full max-w-xl divide-y divide-[#e4e2dc] sm:divide-y-0 sm:grid sm:grid-cols-3 sm:gap-6 pt-3 sm:pt-6 border-t border-[#e4e2dc]">
                            {keyMetrics.map(metric => (
                                <div
                                    key={metric.label}
                                    className="min-w-0 py-2.5 sm:py-0 flex items-baseline justify-between gap-4 sm:block"
                                >
                                    <dt className="font-label-mono text-xs text-on-surface-subtle">
                                        {metric.label}
                                    </dt>
                                    <dd className="font-headline-md font-bold text-sm sm:text-lg text-[#111318] sm:mt-0.5 tabular-nums shrink-0">
                                        {metric.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </motion.div>

                    {/* Right / Portrait Column */}
                    <HeroPortrait heroRef={heroRef} shouldReduceMotion={shouldReduceMotion} />
                </div>
            </div>
        </section>
    );
};
