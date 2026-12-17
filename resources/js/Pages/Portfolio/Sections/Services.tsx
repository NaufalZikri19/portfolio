import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Services: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    const focusPillars = [
        {
            role: 'Business & System Analysis',
            title: 'Proses Bisnis & Alur Sistem',
            desc: 'Memetakan alur operasional eksisting, menyusun spesifikasi fungsional, dan merancang struktur basis data relasional SQL.',
        },
        {
            role: 'ERP Specialist',
            title: 'Implementasi Odoo ERP',
            desc: 'Mengonfigurasi modul rantai pasok, stok, produksi, dan Point of Sale (POS) untuk mengurangi pencatatan manual.',
        },
        {
            role: 'IT Operations & Web Support',
            title: 'Operasional TI, SQL & Web',
            desc: 'Pelaporan data SQL, pemantauan infrastruktur (STO, Genset, PLC), serta pengembangan aplikasi Laravel dan Google Gemini AI.',
        },
    ];

    const workflowSteps = [
        {
            step: '01',
            title: 'Pemetaan Bisnis',
            detail: 'Identifikasi bottleneck operasional dan perumusan spesifikasi sistem.',
        },
        {
            step: '02',
            title: 'Struktur Data & ERP',
            detail: 'Perancangan skema SQL, konfigurasi modul Odoo ERP, atau integrasi Laravel & AI.',
        },
        {
            step: '03',
            title: 'Validasi Operasional',
            detail: 'Uji stabilitas di lingkungan produksi dan pengukuran efisiensi nyata.',
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="services">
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
                            Fokus Kontribusi &amp; Alur Kerja
                        </h2>
                    </div>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Cakupan peran inti dan pendekatan terstruktur dari pemetaan hingga validasi produksi
                    </p>
                </motion.div>

                {/* Unified 1px-bordered Ledger Container (avoids stacked identical card walls) */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    className="rounded-xl border border-[#1c202a] bg-[#0f1117] overflow-hidden"
                >
                    {/* Top Row: 3 Core Contribution Pillars */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#1c202a]">
                        {focusPillars.map(item => (
                            <div key={item.title} className="p-6 sm:p-8 min-w-0 flex flex-col gap-2.5">
                                <span className="font-label-mono text-xs text-accent font-medium">
                                    {item.role}
                                </span>
                                <h3 className="font-headline-md font-bold text-lg sm:text-xl text-white [text-wrap:balance]">
                                    {item.title}
                                </h3>
                                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Row: Concise 3-Step Execution Flow */}
                    <div className="border-t border-[#1c202a] bg-[#08090c]/60 px-6 sm:px-8 py-6">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                                {workflowSteps.map(phase => (
                                    <div key={phase.step} className="min-w-0 flex items-start gap-3">
                                        <span className="font-label-mono text-xs font-semibold text-accent tabular-nums pt-0.5 shrink-0">
                                            {phase.step}
                                        </span>
                                        <div className="min-w-0">
                                            <div className="font-headline-md font-semibold text-sm text-white">
                                                {phase.title}
                                            </div>
                                            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-0.5 [text-wrap:pretty]">
                                                {phase.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="lg:border-l lg:border-[#1c202a] lg:pl-6 shrink-0">
                                <a
                                    href="#contact"
                                    className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#161922] border border-[#1c202a] hover:border-[#282d3b] text-xs font-label-mono text-accent hover:text-white transition-colors"
                                >
                                    Diskusikan Kebutuhan
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
