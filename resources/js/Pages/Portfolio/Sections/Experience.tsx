import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TracingBeam } from '@/Components/UI';

export const Experience: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    return (
        <section className="py-16 sm:py-24 relative" id="experience">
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
                            Pengalaman &amp; Pendidikan
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Sertifikasi profesi nasional, pendidikan formal, dan pengalaman industri
                    </div>
                </motion.div>

                {/* Chronological Ledger Stream wrapped with Scroll-driven Tracing Beam */}
                <TracingBeam>
                    <div className="divide-y divide-[#1c202a] border-y border-[#1c202a]">
                        {/* Milestone 01: BNSP CWDev */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                        >
                            <div className="lg:col-span-3 flex flex-col">
                                <span className="font-headline-md font-bold text-xl sm:text-2xl text-white">2026 – 2029</span>
                                <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                    Sertifikasi Profesi Nasional
                                </span>
                                <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5">
                                    LSP Informatika • BNSP (Juni 2026 – Juni 2029)
                                </span>
                            </div>

                            <div className="lg:col-span-9 flex flex-col">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-white [text-wrap:balance]">
                                        Pengembang Web / Web Developer (CWDev)
                                    </h3>
                                    <span className="px-2.5 py-0.5 rounded text-xs font-label-mono bg-[#161922] border border-[#1c202a] text-accent">
                                        Kompeten Terverifikasi
                                    </span>
                                </div>

                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-4 [text-wrap:pretty]">
                                    Sertifikasi kompetensi nasional bidang pengembangan perangkat lunak dan pemrograman yang diterbitkan
                                    oleh <strong className="text-white font-medium">Badan Nasional Sertifikasi Profesi (BNSP)</strong>{' '}
                                    melalui Lembaga Sertifikasi Profesi (LSP) Informatika sebagai fondasi teknis dalam koordinasi
                                    bersama tim pengembang.
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        SKKNI Pemrograman Web
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Software Engineering
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Database Architecture
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Milestone 02: Telkom University */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                        >
                            <div className="lg:col-span-3 flex flex-col">
                                <span className="font-headline-md font-bold text-xl sm:text-2xl text-white">2022 – 2026</span>
                                <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                    Pendidikan Sarjana (S1)
                                </span>
                                <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5">
                                    Telkom University Purwokerto
                                </span>
                            </div>

                            <div className="lg:col-span-9 flex flex-col">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-white [text-wrap:balance]">
                                        S1 Sistem Informasi — IPK 3.82 / 4.00
                                    </h3>
                                </div>

                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-4 [text-wrap:pretty]">
                                    Fokus pada analisis proses bisnis, perancangan dan pengelolaan sistem informasi enterprise{' '}
                                    <strong className="text-white font-medium">Odoo ERP</strong>, manajemen basis data relasional,
                                    analisis data, serta rekayasa perangkat lunak.
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Analisis Sistem Informasi
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Enterprise ERP Odoo
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Laravel &amp; MySQL
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        AI Integration
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Milestone 03: PT Telkom Witel Papua */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                        >
                            <div className="lg:col-span-3 flex flex-col">
                                <span className="font-headline-md font-bold text-xl sm:text-2xl text-white">2021</span>
                                <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                    Magang Industri (Saat SMK RPL)
                                </span>
                                <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5">
                                    Juli – Sept 2021 • Jayapura, Papua
                                </span>
                            </div>

                            <div className="lg:col-span-9 flex flex-col">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-white [text-wrap:balance]">
                                        Operation Network &amp; Database (Magang)
                                    </h3>
                                    <span className="px-2.5 py-0.5 rounded text-xs font-label-mono bg-[#161922] border border-[#1c202a] text-white">
                                        PT Telkom Witel Papua
                                    </span>
                                </div>

                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-4 [text-wrap:pretty]">
                                    Ditempatkan di Unit Ruang Operation Network untuk mendukung keandalan infrastruktur data dan
                                    jaringan telekomunikasi regional:
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs font-body-md text-on-surface-variant">
                                    <div className="p-3 rounded-lg bg-[#0f1117] border border-[#1c202a]">
                                        Manipulasi data terstruktur menggunakan kueri SQL (INNER JOIN, GROUP BY) untuk rekapitulasi data operasional.
                                    </div>
                                    <div className="p-3 rounded-lg bg-[#0f1117] border border-[#1c202a]">
                                        Mempelajari dan memantau operasional sistem Sentral Telepon Otomat (STO) telekomunikasi regional.
                                    </div>
                                    <div className="p-3 rounded-lg bg-[#0f1117] border border-[#1c202a]">
                                        Melakukan inspeksi berkala ruang genset untuk kesiapan suplai daya cadangan jaringan.
                                    </div>
                                    <div className="p-3 rounded-lg bg-[#0f1117] border border-[#1c202a]">
                                        Mengikuti pelatihan pemrograman modul Base Unit PLC untuk pemeliharaan infrastruktur.
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Kueri Basis Data SQL
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        Network Monitoring
                                    </span>
                                    <span className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-on-surface-subtle">
                                        STO &amp; PLC Infrastructure
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Milestone 04: SMK Hikmah Yapis */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                        >
                            <div className="lg:col-span-3 flex flex-col">
                                <span className="font-headline-md font-bold text-xl sm:text-2xl text-white">2019 – 2022</span>
                                <span className="font-label-mono text-xs text-accent font-medium mt-1">
                                    Pendidikan Menengah Kejuruan
                                </span>
                                <span className="font-label-mono text-xs text-on-surface-subtle mt-0.5">
                                    Kota Jayapura, Papua
                                </span>
                            </div>

                            <div className="lg:col-span-9 flex flex-col">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h3 className="font-headline-md font-semibold text-lg sm:text-xl text-white [text-wrap:balance]">
                                        SMK Hikmah Yapis Jayapura
                                    </h3>
                                    <span className="px-2.5 py-0.5 rounded text-xs font-label-mono bg-[#161922] border border-[#1c202a] text-white">
                                        Rekayasa Perangkat Lunak (RPL)
                                    </span>
                                </div>

                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                    Menyelesaikan pendidikan menengah kejuruan pada bidang Rekayasa Perangkat Lunak, membangun fondasi
                                    logika pemrograman, algoritma, perancangan basis data relasional, serta siklus pengembangan perangkat
                                    lunak (SDLC).
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </TracingBeam>
            </div>
        </section>
    );
};
