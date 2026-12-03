import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const Services: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const services = [
        {
            category: 'Business & System Analysis',
            title: 'Analisis Proses Bisnis & Alur Sistem',
            desc: 'Menerjemahkan kebutuhan operasional bisnis menjadi struktur alur kerja (system workflow), spesifikasi fungsional, dan pemodelan basis data relasional yang rapi.',
            points: [
                'Pemetaan proses bisnis eksisting dan identifikasi bottleneck operasional.',
                'Perancangan struktur alur data, validasi aturan bisnis, dan skema relasional SQL.',
                'Dokumentasi teknis dan komunikasi lintas-tim bersama tim pengembang.',
            ],
        },
        {
            category: 'ERP Specialist',
            title: 'Implementasi & Konfigurasi Odoo ERP',
            desc: 'Mendigitalisasi alur proses bisnis usaha maupun UMKM guna menyatukan pencatatan produksi, stok, dan distribusi dalam satu sistem ERP terintegrasi.',
            points: [
                'Pemetaan proses operasional harian dan kebutuhan modul Odoo ERP.',
                'Konfigurasi rantai pasok (Supply Chain), inventaris, dan Point of Sale (POS).',
                'Menurunkan beban rekapitulasi manual dan menjaga akurasi stok real-time.',
            ],
        },
        {
            category: 'IT Operations & Web Support',
            title: 'Operasional TI, Data SQL & Solusi Web',
            desc: 'Mendukung operasional infrastruktur TI harian, pengolahan & pelaporan data berbasis SQL, serta pengembangan aplikasi web Laravel dan integrasi Google Gemini AI.',
            points: [
                'Pengolahan dan rekapitulasi data operasional menggunakan kueri SQL (INNER JOIN, GROUP BY).',
                'Dukungan operasional TI & pemantauan kesiapan infrastruktur (STO, Genset, PLC).',
                'Pengembangan sistem end-to-end berbasis Laravel, MySQL, dan API Google Gemini AI.',
            ],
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
                    className="border-b border-[#1c202a] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight [text-wrap:balance]">
                            Solusi Rekayasa &amp; Sistem
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Fokus pada efisiensi operasional, stabilitas backend, dan dampak bisnis nyata
                    </div>
                </motion.div>

                {/* 3 Pillars Grid with Spotlight Card */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                    {services.map((item, idx) => (
                        <motion.div
                            key={item.title}
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
                        >
                            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
                                <div>
                                    <div className="pb-3 mb-4 border-b border-[#1c202a] text-xs font-label-mono text-on-surface-subtle">
                                        {item.category}
                                    </div>

                                    <h3 className="font-headline-md font-bold text-lg sm:text-xl text-white mb-3 [text-wrap:balance]">
                                        {item.title}
                                    </h3>

                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6 [text-wrap:pretty]">
                                        {item.desc}
                                    </p>

                                    <div className="space-y-2.5 font-body-md text-xs sm:text-sm text-on-surface-variant mb-6">
                                        {item.points.map((pt, pIdx) => (
                                            <div key={pIdx} className="text-on-surface-variant flex items-start gap-2">
                                                <span className="w-1 h-1 rounded-full bg-accent/60 mt-2 shrink-0" />
                                                <span>{pt}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-[#1c202a]">
                                    <a
                                        href="#contact"
                                        className="text-xs font-label-mono text-accent hover:underline transition-all inline-flex items-center min-h-[44px] sm:min-h-0 py-1 sm:py-0"
                                    >
                                        Konsultasikan Kebutuhan
                                    </a>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
