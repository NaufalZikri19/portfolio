import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Experience: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    const telkomHighlights = [
        'Kueri SQL (INNER JOIN, GROUP BY) untuk rekapitulasi data operasional.',
        'Pemantauan operasional Sentral Telepon Otomat (STO) regional.',
        'Inspeksi berkala ruang genset untuk kesiapan suplai daya cadangan.',
        'Pelatihan pemrograman modul Base Unit PLC pemeliharaan infrastruktur.',
    ];

    return (
        <section className="py-12 sm:py-20 lg:py-24 border-b border-[#e4e2dc]" id="experience">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="pb-5 mb-1 sm:pb-6 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4"
                >
                    <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-[#111318] tracking-tight [text-wrap:balance]">
                        Pengalaman &amp; Pendidikan
                    </h2>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm leading-relaxed">
                        Sertifikasi profesi nasional, pendidikan formal, dan pengalaman industri
                    </p>
                </motion.div>

                {/* Swiss-Editorial Chronological Ledger */}
                <div className="divide-y divide-[#e4e2dc] border-t border-[#e4e2dc]">
                    {/* Milestone 01: BNSP CWDev */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
                    >
                        <div className="lg:col-span-3 min-w-0 flex flex-col">
                            <span className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tabular-nums">
                                Berlaku 2026 – 2029
                            </span>
                            <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                Sertifikasi Profesi Nasional
                            </span>
                            <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5 leading-relaxed">
                                LSP Informatika • BNSP (Juni 2026 – Juni 2029)
                            </span>
                        </div>

                        <div className="lg:col-span-9 min-w-0 flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3 mb-2">
                                <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-[#111318] [text-wrap:balance]">
                                    Pengembang Web / Web Developer (CWDev)
                                </h3>
                                <span className="font-label-mono text-xs text-accent font-medium shrink-0">
                                    Kompeten Terverifikasi
                                </span>
                            </div>

                            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[68ch] mb-3 [text-wrap:pretty]">
                                Sertifikasi kompetensi nasional bidang pengembangan perangkat lunak dari{' '}
                                <strong className="text-[#111318] font-semibold">BNSP</strong> melalui LSP Informatika sebagai
                                fondasi teknis dalam koordinasi bersama tim pengembang.
                            </p>

                            <div className="font-label-mono text-xs text-on-surface-subtle leading-relaxed">
                                SKKNI Pemrograman Web · Software Engineering · Database Architecture
                            </div>
                        </div>
                    </motion.div>

                    {/* Milestone 02: Telkom University */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
                    >
                        <div className="lg:col-span-3 min-w-0 flex flex-col">
                            <span className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tabular-nums">
                                2022 – 2026
                            </span>
                            <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                Pendidikan Sarjana (S1)
                            </span>
                            <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5 leading-relaxed">
                                Telkom University Purwokerto
                            </span>
                        </div>

                        <div className="lg:col-span-9 min-w-0 flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3 mb-2">
                                <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-[#111318] tabular-nums [text-wrap:balance]">
                                    S1 Sistem Informasi — IPK 3,82 / 4,00
                                </h3>
                            </div>

                            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[68ch] mb-3 [text-wrap:pretty]">
                                Fokus pada analisis proses bisnis, perancangan dan pengelolaan sistem enterprise{' '}
                                <strong className="text-[#111318] font-semibold">Odoo ERP</strong>, manajemen basis data relasional,
                                analisis data, serta rekayasa perangkat lunak.
                            </p>

                            <div className="font-label-mono text-xs text-on-surface-subtle leading-relaxed">
                                Analisis Sistem Informasi · Enterprise ERP Odoo · Laravel &amp; MySQL · AI Integration
                            </div>
                        </div>
                    </motion.div>

                    {/* Milestone 03: PT Telkom Witel Papua */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
                    >
                        <div className="lg:col-span-3 min-w-0 flex flex-col">
                            <span className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tabular-nums">
                                2021
                            </span>
                            <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                Magang Industri (Saat SMK RPL)
                            </span>
                            <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5 tabular-nums leading-relaxed">
                                Juli – Sept 2021 • Jayapura, Papua
                            </span>
                        </div>

                        <div className="lg:col-span-9 min-w-0 flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3 mb-2">
                                <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-[#111318] [text-wrap:balance]">
                                    Operation Network &amp; Database (Magang)
                                </h3>
                                <span className="font-label-mono text-xs text-[#111318] font-medium shrink-0">
                                    PT Telkom Witel Papua
                                </span>
                            </div>

                            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[68ch] mb-3.5 sm:mb-4 [text-wrap:pretty]">
                                Ditempatkan di Unit Ruang Operation Network untuk mendukung keandalan infrastruktur data dan
                                jaringan telekomunikasi regional:
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-3.5 sm:mb-4 text-sm font-body-md text-on-surface-variant leading-relaxed">
                                {telkomHighlights.map(item => (
                                    <li key={item} className="flex items-start gap-2.5 min-w-0">
                                        <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                                        <span className="[text-wrap:pretty]">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="font-label-mono text-xs text-on-surface-subtle leading-relaxed">
                                Kueri Basis Data SQL · Network Monitoring · STO &amp; PLC Infrastructure
                            </div>
                        </div>
                    </motion.div>

                    {/* Milestone 04: SMK Hikmah Yapis */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
                    >
                        <div className="lg:col-span-3 min-w-0 flex flex-col">
                            <span className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tabular-nums">
                                2019 – 2022
                            </span>
                            <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                Pendidikan Menengah Kejuruan
                            </span>
                            <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5 leading-relaxed">
                                Kota Jayapura, Papua
                            </span>
                        </div>

                        <div className="lg:col-span-9 min-w-0 flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3 mb-2">
                                <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-[#111318] [text-wrap:balance]">
                                    SMK Hikmah Yapis Jayapura
                                </h3>
                                <span className="font-label-mono text-xs text-[#111318] font-medium shrink-0">
                                    Rekayasa Perangkat Lunak (RPL)
                                </span>
                            </div>

                            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[68ch] [text-wrap:pretty]">
                                Membangun fondasi logika pemrograman, algoritma, perancangan basis data relasional, serta
                                siklus pengembangan perangkat lunak (SDLC).
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
