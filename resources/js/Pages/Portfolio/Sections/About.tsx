import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const About: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    const credentials = [
        { label: 'Pendidikan', val: 'S1 Sistem Informasi (2022–2026)', hl: false },
        { label: 'Institusi', val: 'Telkom University Purwokerto', hl: false },
        { label: 'IPK Kumulatif', val: '3,82 / 4,00', hl: true },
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
        <section className="py-12 sm:py-20 lg:py-24 border-b border-[#e4e2dc]" id="about">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="pb-5 mb-8 sm:pb-6 sm:mb-12 border-b border-[#e4e2dc] flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4"
                >
                    <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-[#111318] tracking-tight [text-wrap:balance]">
                        Latar Belakang &amp; Fondasi
                    </h2>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm leading-relaxed tabular-nums">
                        S1 Sistem Informasi • Telkom University • BNSP CWDev
                    </p>
                </motion.div>

                {/* Card-free 2-Column Editorial Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
                    {/* Left Column (7 cols): Narrative & Typographic Competency Index */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="lg:col-span-7 min-w-0"
                    >
                        <h3 className="font-headline-md font-semibold text-lg sm:text-2xl text-[#111318] mb-4 sm:mb-5 leading-snug [text-wrap:balance]">
                            Menerjemahkan kebutuhan operasional bisnis menjadi struktur alur kerja dan solusi sistem yang terukur.
                        </h3>

                        <div className="space-y-3.5 sm:space-y-4 font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[65ch] [text-wrap:pretty]">
                            <p>
                                Lulusan{' '}
                                <strong className="text-[#111318] font-semibold">
                                    S1 Sistem Informasi Universitas Telkom Purwokerto
                                </strong>{' '}
                                yang berfokus pada pemetaan proses bisnis, perancangan alur kerja sistem, pengelolaan
                                basis data relasional, konfigurasi <strong className="text-[#111318] font-semibold">Odoo ERP</strong>,
                                dan dukungan operasional TI harian.
                            </p>

                            <p>
                                Memiliki latar belakang rekayasa perangkat lunak (<strong className="text-[#111318] font-semibold">Laravel, MySQL</strong>,
                                integrasi <strong className="text-[#111318] font-semibold">Google Gemini AI</strong>) serta sertifikasi
                                nasional <strong className="text-[#111318] font-semibold">BNSP Certified Web Developer (CWDev)</strong>{' '}
                                untuk menjembatani kebutuhan bisnis dan tim pengembang pada posisi{' '}
                                <strong className="text-[#111318] font-semibold">Business Analyst</strong>,{' '}
                                <strong className="text-[#111318] font-semibold">System Analyst</strong>,{' '}
                                <strong className="text-[#111318] font-semibold">ERP Specialist</strong>, maupun{' '}
                                <strong className="text-[#111318] font-semibold">IT Operations</strong>.
                            </p>
                        </div>

                        {/* Clean Typographic Competencies List */}
                        <div className="mt-7 pt-5 sm:mt-8 sm:pt-6 border-t border-[#e4e2dc]">
                            <span className="font-label-mono text-xs text-on-surface-subtle uppercase tracking-wider block mb-3">
                                Kompetensi Inti
                            </span>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 font-label-mono text-[13px] sm:text-xs text-[#111318]">
                                {competencies.map(item => (
                                    <li key={item} className="flex items-center gap-2.5 min-w-0">
                                        <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Right Column (5 cols): Editorial Specification Ledger */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45, delay: shouldReduceMotion ? 0 : 0.08 }}
                        className="lg:col-span-5 min-w-0 lg:border-l lg:border-[#e4e2dc] lg:pl-10"
                    >
                        <div className="pb-3 mb-1 border-b border-[#e4e2dc]">
                            <h3 className="font-headline-md font-bold text-base text-[#111318]">
                                Spesifikasi Kredensial
                            </h3>
                        </div>

                        <dl className="divide-y divide-[#e4e2dc] text-xs font-label-mono">
                            {credentials.map(row => (
                                <div
                                    key={row.label}
                                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-4"
                                >
                                    <dt className="text-on-surface-subtle shrink-0">{row.label}</dt>
                                    <dd
                                        className={`min-w-0 [overflow-wrap:anywhere] tabular-nums text-[13px] sm:text-xs ${
                                            row.hl ? 'text-accent font-semibold' : 'text-[#111318] font-medium'
                                        } sm:text-right`}
                                    >
                                        {row.val}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-5 pt-4 border-t border-[#e4e2dc] flex flex-wrap items-center justify-between gap-4">
                            <div className="min-w-0">
                                <div className="text-xs font-label-mono text-on-surface-subtle">
                                    Jalur Komunikasi
                                </div>
                                <div className="text-[13px] sm:text-xs font-label-mono text-[#111318] font-medium mt-0.5 tabular-nums">
                                    +62 821-9848-7319
                                </div>
                            </div>
                            <a
                                href="#contact"
                                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors"
                            >
                                Hubungi Saya
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
