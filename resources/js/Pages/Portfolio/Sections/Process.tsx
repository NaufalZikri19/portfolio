import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const Process: React.FC = () => {
    const phases = [
        {
            num: '01',
            tag: 'Analisis & Desain',
            title: 'Analisis Kebutuhan & Perancangan Skema',
            desc: 'Membedah alur operasional bisnis secara mendalam untuk mengidentifikasi bottleneck manual, merumuskan spesifikasi fungsional, dan merancang arsitektur basis data relasional ternormalisasi.',
            output: 'Output: Skema ERD & Spesifikasi Arsitektur',
        },
        {
            num: '02',
            tag: 'Pengembangan',
            title: 'Rekayasa Modular & Integrasi AI',
            desc: 'Mengembangkan kode backend modular berbasis Laravel atau konfigurasi modul ERP Odoo, mengintegrasikan Google Gemini AI via REST API, serta memvalidasi kueri basis data bebas bug.',
            output: 'Output: Aplikasi Teruji & Integrasi Model AI',
        },
        {
            num: '03',
            tag: 'Peluncuran',
            title: 'Peluncuran Server & Pengukuran Dampak',
            desc: 'Menerapkan sistem ke server produksi dengan konfigurasi domain kustom & sertifikat SSL aman, menyediakan panduan teknis operasional, dan mengukur efisiensi sistem riil.',
            output: 'Output: Live Production & Dokumentasi Lengkap',
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="process">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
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
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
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
