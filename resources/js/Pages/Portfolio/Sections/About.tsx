import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpotlightCard, MagneticButton } from '@/Components/UI';

export const About: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    const credentials = [
        { label: 'Pendidikan', val: 'S1 Sistem Informasi (2022–2026)', hl: false },
        { label: 'Institusi', val: 'Telkom University Purwokerto', hl: false },
        { label: 'IPK Kumulatif', val: '3.82 / 4.00', hl: true },
        { label: 'Fokus Peran', val: 'Business & System Analyst • ERP & IT Ops', hl: false },
        { label: 'Sertifikasi', val: 'BNSP CWDev (Juni 2026 – Juni 2029)', hl: false },
        { label: 'Domisili', val: 'Purwokerto, Jawa Tengah', hl: false },
        { label: 'Ketersediaan', val: 'Siap Berkontribusi Segera', hl: true },
    ];

    const competencies = [
        'Analisis Proses Bisnis',
        'System Workflow',
        'Odoo ERP',
        'SQL & Basis Data Relasional',
        'IT Operations & Monitoring',
        'Komunikasi Lintas-Tim',
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="about">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    className="border-b border-[#1c202a] pb-6 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight [text-wrap:balance]">
                            Latar Belakang &amp; Fondasi
                        </h2>
                    </div>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm tabular-nums">
                        S1 Sistem Informasi (Telkom University) • IPK 3.82 / 4.00 • BNSP CWDev
                    </p>
                </motion.div>

                {/* 2-Column Grid: Concise Narrative (Left) + Credential Ledger (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column (7 cols): Concise Narrative & Core Competencies */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : 0.08 }}
                        className="lg:col-span-7 min-w-0"
                    >
                        <SpotlightCard className="p-6 sm:p-8">
                            <h3 className="font-headline-md font-bold text-xl sm:text-2xl text-white mb-4 leading-snug [text-wrap:balance]">
                                Menerjemahkan kebutuhan operasional bisnis menjadi struktur alur kerja dan solusi sistem yang terukur.
                            </h3>

                            <div className="space-y-4 font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[65ch] [text-wrap:pretty]">
                                <p>
                                    Lulusan{' '}
                                    <strong className="text-white font-medium">
                                        S1 Sistem Informasi Universitas Telkom Purwokerto
                                    </strong>{' '}
                                    (<span className="text-white font-medium font-label-mono tabular-nums">IPK 3.82 / 4.00</span>)
                                    dengan fokus pada analisis proses bisnis, perancangan alur sistem, basis data relasional,
                                    konfigurasi <strong className="text-white font-medium">Odoo ERP</strong>, dan dukungan
                                    operasional TI.
                                </p>

                                <p>
                                    Ditopang latar belakang rekayasa perangkat lunak (<strong className="text-white font-medium">Laravel, MySQL</strong>,
                                    integrasi <strong className="text-white font-medium">Google Gemini AI</strong>) serta sertifikasi
                                    nasional <strong className="text-white font-medium">BNSP Web Developer (CWDev)</strong> untuk
                                    komunikasi lintas-tim yang presisi pada peran{' '}
                                    <strong className="text-white font-medium">Business Analyst</strong>,{' '}
                                    <strong className="text-white font-medium">System Analyst</strong>,{' '}
                                    <strong className="text-white font-medium">ERP Specialist</strong>, maupun{' '}
                                    <strong className="text-white font-medium">IT Operations</strong>.
                                </p>
                            </div>

                            {/* Competencies Tags */}
                            <div className="mt-7 pt-6 border-t border-[#1c202a]">
                                <span className="font-label-mono text-xs text-on-surface-subtle uppercase tracking-wider block mb-3">
                                    Kompetensi Inti
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {competencies.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded text-xs font-label-mono bg-[#161922] border border-[#1c202a] text-on-surface-variant"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.div>

                    {/* Right Column (5 cols): Data Specification Table */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : 0.16 }}
                        className="lg:col-span-5 min-w-0"
                    >
                        <SpotlightCard className="p-6 sm:p-8">
                            <div className="pb-3 mb-2 border-b border-[#1c202a]">
                                <h3 className="font-headline-md font-bold text-base text-white">
                                    Spesifikasi Kredensial
                                </h3>
                            </div>

                            {/* Ledger Rows */}
                            <dl className="divide-y divide-[#1c202a] text-xs font-label-mono">
                                {credentials.map(row => (
                                    <div
                                        key={row.label}
                                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                                    >
                                        <dt className="text-on-surface-subtle shrink-0">{row.label}</dt>
                                        <dd
                                            className={`min-w-0 [overflow-wrap:anywhere] tabular-nums ${
                                                row.hl ? 'text-accent font-semibold' : 'text-white font-medium'
                                            } sm:text-right`}
                                        >
                                            {row.val}
                                        </dd>
                                    </div>
                                ))}
                            </dl>

                            {/* Contact Shortcut */}
                            <div className="mt-6 pt-5 border-t border-[#1c202a] flex flex-wrap items-center justify-between gap-4">
                                <div className="min-w-0">
                                    <div className="text-xs font-label-mono text-on-surface-subtle">
                                        Jalur Komunikasi
                                    </div>
                                    <div className="text-xs font-label-mono text-white mt-0.5 tabular-nums">
                                        +62 821-9848-7319
                                    </div>
                                </div>
                                <MagneticButton href="#contact" strength={0.2}>
                                    <span className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors shadow-[0_0_14px_rgba(155,184,255,0.15)]">
                                        Hubungi Saya
                                    </span>
                                </MagneticButton>
                            </div>
                        </SpotlightCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
