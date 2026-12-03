import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpotlightCard, MagneticButton } from '@/Components/UI';

export const About: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    return (
        <section className="py-16 sm:py-24 relative" id="about">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    className="border-b border-[#1c202a] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight [text-wrap:balance]">
                            Latar Belakang &amp; Fondasi
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        S1 Sistem Informasi (Telkom University) • IPK 3.82 / 4.00 • BNSP CWDev
                    </div>
                </motion.div>

                {/* 2-Column Minimal Grid with Spotlight Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Column (7 cols): Narrative & Competencies */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
                        className="lg:col-span-7 flex flex-col gap-8"
                    >
                        <SpotlightCard className="p-6 sm:p-8">
                            <h3 className="font-headline-md font-bold text-xl sm:text-2xl text-white mb-4 leading-snug [text-wrap:balance]">
                                Menerjemahkan kebutuhan operasional bisnis menjadi struktur alur kerja dan solusi sistem yang terukur.
                            </h3>

                            <div className="space-y-4 font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                <p>
                                    Saya adalah lulusan{' '}
                                    <strong className="text-white font-medium">
                                        S1 Sistem Informasi Universitas Telkom Purwokerto
                                    </strong>{' '}
                                    dengan Indeks Prestasi Kumulatif{' '}
                                    <strong className="text-white font-medium font-label-mono">
                                        3.82 / 4.00
                                    </strong>{' '}
                                    dan fokus pada analisis proses bisnis, perancangan alur sistem, pengelolaan basis data
                                    relasional, konfigurasi sistem ERP (<strong className="text-white font-medium">Odoo</strong>),
                                    serta dukungan operasional TI.
                                </p>

                                <p>
                                    Terbiasa menerjemahkan kebutuhan operasional menjadi struktur alur kerja yang efisien.
                                    Saya juga memiliki latar belakang rekayasa perangkat lunak (<strong className="text-white font-medium">Laravel &amp; MySQL</strong>,
                                    integrasi <strong className="text-white font-medium">Google Gemini AI</strong>) serta sertifikasi
                                    nasional <strong className="text-white font-medium">BNSP Certified Web Developer (CWDev)</strong>{' '}
                                    sebagai nilai tambah komunikasi lintas-tim bersama pengembang.
                                </p>

                                <p>
                                    Pendekatan kerja saya berakar pada implementasi nyata: pemetaan rantai pasok berbasis Odoo ERP
                                    pada usaha peternakan <strong className="text-white font-medium">Sirimby - Fresh Milk</strong> yang
                                    memangkas rekapitulasi manual hingga 40%, serta perancangan sistem reservasi{' '}
                                    <strong className="text-white font-medium">GumbregQuickBook</strong> yang meniadakan risiko
                                    konflik jadwal hingga 0%.
                                </p>

                                <p>
                                    Terstruktur, adaptif, dan siap berkontribusi pada posisi{' '}
                                    <strong className="text-white font-medium">Business Analyst</strong>,{' '}
                                    <strong className="text-white font-medium">System Analyst</strong>,{' '}
                                    <strong className="text-white font-medium">ERP Specialist</strong>, maupun{' '}
                                    <strong className="text-white font-medium">IT Operations</strong>.
                                </p>
                            </div>

                            {/* Competencies Tags */}
                            <div className="mt-8 pt-6 border-t border-[#1c202a]">
                                <span className="font-label-mono text-xs text-on-surface-subtle uppercase tracking-wider block mb-3">
                                    Kompetensi Inti
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        'Analisis Proses Bisnis',
                                        'System Workflow',
                                        'Odoo ERP',
                                        'SQL & Basis Data Relasional',
                                        'IT Operations & Monitoring',
                                        'Komunikasi Lintas-Tim',
                                    ].map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded text-xs font-label-mono bg-[#161922] border border-[#1c202a] text-on-surface-variant hover:text-white transition-colors"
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
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
                        className="lg:col-span-5 flex flex-col gap-6"
                    >
                        <SpotlightCard className="p-6 sm:p-8">
                            <div className="pb-3 mb-2 border-b border-[#1c202a]">
                                <h3 className="font-headline-md font-bold text-base text-white">
                                    Spesifikasi Kredensial
                                </h3>
                            </div>

                            {/* Ledger Rows */}
                            <div className="divide-y divide-[#1c202a] text-xs font-label-mono">
                                {[
                                    { label: 'Pendidikan:', val: 'S1 Sistem Informasi (2022–2026)', hl: false },
                                    { label: 'Institusi:', val: 'Telkom University Purwokerto', hl: false },
                                    { label: 'IPK Kumulatif:', val: '3.82 / 4.00', hl: true },
                                    { label: 'Fokus Peran:', val: 'Business & System Analyst • ERP & IT Ops', hl: false },
                                    { label: 'Sertifikasi:', val: 'BNSP CWDev (Juni 2026 – Juni 2029)', hl: false },
                                    { label: 'Domisili:', val: 'Purwokerto, Jawa Tengah', hl: false },
                                    { label: 'Ketersediaan:', val: 'Siap Berkontribusi Segera', hl: true },
                                ].map((row, idx) => (
                                    <div
                                        key={idx}
                                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                                    >
                                        <span className="text-on-surface-subtle">{row.label}</span>
                                        <span
                                            className={`${row.hl ? 'text-accent font-semibold' : 'text-white font-medium'
                                                } sm:text-right`}
                                        >
                                            {row.val}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Contact Shortcut */}
                            <div className="mt-6 pt-5 border-t border-[#1c202a] flex items-center justify-between gap-4">
                                <div>
                                    <div className="text-[11px] font-label-mono text-on-surface-subtle">
                                        Jalur Komunikasi
                                    </div>
                                    <div className="text-xs font-label-mono text-white mt-0.5">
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
