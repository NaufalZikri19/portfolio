import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const Process: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const phases = [
        {
            num: '01',
            tag: 'Pemetaan Bisnis',
            title: 'Analisis Proses Bisnis & Kebutuhan',
            desc: 'Membedah alur operasional harian secara langsung untuk menemukan hambatan pencatatan manual, merumuskan kebutuhan fungsional, dan menyusun alur sistem yang terstruktur.',
            output: 'Output: Pemetaan Workflow & Spesifikasi Sistem',
        },
        {
            num: '02',
            tag: 'Perancangan & Konfigurasi',
            title: 'Struktur Data, ERP & Implementasi',
            desc: 'Merancang skema basis data relasional (MySQL/SQL), mengonfigurasi modul operasional Odoo ERP, atau membangun sistem Laravel dan integrasi API Google Gemini AI bersama tim.',
            output: 'Output: Modul ERP / Sistem Terintegrasi',
        },
        {
            num: '03',
            tag: 'Operasional & Evaluasi',
            title: 'Validasi Operasional & Pengukuran Dampak',
            desc: 'Memastikan sistem berjalan stabil dalam operasional harian, memantau kesiapan alur kerja dan data laporan, serta mengukur efisiensi nyata dibanding proses manual.',
            output: 'Output: Sistem Stabil & Dampak Terukur',
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="process">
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
                            Alur Kerja Rekayasa Sistem
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Pendekatan terstruktur berbasis analisis kebutuhan, implementasi modular, dan pengujian produksi
                    </div>
                </motion.div>

                {/* 3-Phase Continuum Grid with Spotlight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {phases.map((phase, idx) => (
                        <motion.div
                            key={phase.num}
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
                        >
                            <SpotlightCard className="h-full flex flex-col p-6 sm:p-8 justify-between">
                                <div>
                                    <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-[#1c202a]">
                                        <span className="font-headline-md font-bold text-2xl text-accent">{phase.num}</span>
                                        <span className="font-label-mono text-xs text-on-surface-subtle">{phase.tag}</span>
                                    </div>

                                    <h3 className="font-headline-md font-bold text-lg text-white mb-2 [text-wrap:balance]">
                                        {phase.title}
                                    </h3>

                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6 [text-wrap:pretty]">
                                        {phase.desc}
                                    </p>
                                </div>

                                <div className="mt-auto pt-4 border-t border-[#1c202a] text-xs font-label-mono text-on-surface-subtle">
                                    {phase.output}
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
