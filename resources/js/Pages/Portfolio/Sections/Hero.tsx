import React from 'react';
import { motion } from 'framer-motion';
import { InteractiveGrid, MagneticButton } from '@/Components/UI';

export const Hero: React.FC = () => {
    return (
        <section
            id="hero"
            className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pb-16 pt-20 sm:pb-20 sm:pt-28 border-b border-[#1c202a]"
            aria-labelledby="hero-name"
        >
            {/* Vengence-inspired Interactive Ambient Grid */}
            <InteractiveGrid className="opacity-80" />

            <div className="relative z-10 mx-auto w-full max-w-[1200px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Left / Content Column (7 cols on desktop) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7 flex flex-col items-start text-left"
                    >
                        {/* Role Tag (calm solid dot per design system) */}
                        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f1117]/90 border border-[#1c202a] backdrop-blur-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span className="font-label-mono text-xs text-on-surface-variant font-medium">
                                Fresh Graduate S1 Sistem Informasi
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
                        <p className="mb-8 max-w-[46ch] font-body-md text-base sm:text-lg text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            Menjembatani analisis proses bisnis dengan rekayasa aplikasi web yang siap dipakai teruji pada
                            sistem reservasi live dan implementasi ERP terintegrasi.
                        </p>

                        {/* Actions with Magnetic spring physics */}
                        <div className="flex flex-wrap items-center gap-4 mb-10">
                            <MagneticButton href="#contact" strength={0.25}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shadow-[0_0_20px_rgba(155,184,255,0.2)]">
                                    Hubungi Saya
                                </span>
                            </MagneticButton>
                            <MagneticButton href="#projects" strength={0.2}>
                                <span className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#0f1117]/90 border border-[#1c202a] px-6 py-2.5 font-body-md text-xs font-semibold tracking-wide text-white transition-colors hover:border-[#282d3b] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer backdrop-blur-sm">
                                    Lihat Projek Live
                                </span>
                            </MagneticButton>
                        </div>
                    </motion.div>

                    {/* Right / Portrait Column (5 cols on desktop) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5 flex justify-center lg:justify-end"
                    >
                        <figure className="relative w-full max-w-[22rem] sm:max-w-[24rem] aspect-[4/5] overflow-hidden rounded-xl border border-[#1c202a] bg-[#0f1117] shadow-2xl transition-all duration-300 hover:border-[#282d3b] hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
                            <img
                                src="/images/naufal-profile(2).jpeg"
                                alt="Potret Naufal Zikri Hilmy"
                                className="h-full w-full object-cover object-[50%_40%] transition-transform duration-500 hover:scale-105"
                                width="1287"
                                height="1716"
                                fetchPriority="high"
                                decoding="async"
                            />
                        </figure>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
