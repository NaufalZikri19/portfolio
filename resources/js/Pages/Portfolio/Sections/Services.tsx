import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const Services: React.FC = () => {
    const services = [
        {
            category: 'Aplikasi Web',
            title: 'Rekayasa Aplikasi Web End-to-End',
            desc: 'Membangun sistem web kustom dari arsitektur backend, skema basis data relasional, hingga antarmuka pengguna responsif yang cepat dan aman.',
            points: [
                'Pengembangan aplikasi web berbasis framework Laravel & MySQL.',
                'Penerapan manajemen akses berbasis peran (RBAC) & sistem autentikasi aman.',
                'Desain antarmuka responsif modern dengan Tailwind CSS & React.',
            ],
        },
        {
            category: 'Sistem Enterprise',
            title: 'Implementasi & Kustomisasi Odoo ERP',
            desc: 'Mendigitalisasi alur proses bisnis usaha, peternakan, maupun UMKM guna meniadakan keterlambatan rekapitulasi data dan kesalahan stok manual.',
            points: [
                'Analisis proses bisnis eksisting & pemetaan modul ERP sesuai kebutuhan.',
                'Konfigurasi rantai pasok (Supply Chain), inventaris, dan Point of Sale (POS).',
                'Pelacakan batch produksi harian dan akurasi rekapitulasi data keuangan.',
            ],
        },
        {
            category: 'Kecerdasan Buatan',
            title: 'Integrasi Kecerdasan Buatan (AI)',
            desc: 'Menghubungkan API kecerdasan buatan terdepan (seperti Google Gemini AI) ke dalam aplikasi web guna memberikan interaksi cerdas otomatis.',
            points: [
                'Pembangunan asisten AI chatbot interaktif untuk layanan informasi 24/7.',
                'Prompt engineering berbasis konteks data bisnis agar jawaban akurat & aman.',
                'Pemangkasan beban operasional admin hingga 60% dengan otomatisasi cerdas.',
            ],
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="services">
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
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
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
                                        className="text-xs font-label-mono text-accent hover:underline transition-all inline-block"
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
