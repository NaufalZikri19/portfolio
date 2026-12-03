import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const TechStack: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const categories = [
        {
            subtitle: 'Analisis, ERP & Proses Bisnis',
            title: 'Analisis Bisnis, System Workflow & Odoo ERP',
            desc: 'Memetakan alur proses bisnis operasional, menyusun struktur alur kerja dan alur data sistem, serta mengonfigurasi modul Odoo ERP untuk rantai pasok, produksi, stok, dan distribusi.',
            skills: ['Analisis Proses Bisnis', 'System Workflow', 'Odoo ERP', 'Supply Chain & POS', 'MS Office (Excel, Word, PPT)'],
            highlights: ['Analisis Proses Bisnis', 'Odoo ERP'],
        },
        {
            subtitle: 'Operasional TI & Infrastruktur',
            title: 'IT Operations & Infrastructure Monitoring',
            desc: 'Mendukung keandalan operasional jaringan dan infrastruktur TI harian, mulai dari pemantauan Sentral Telepon Otomat (STO), inspeksi power backup genset, hingga pemrograman modul Base Unit PLC.',
            skills: ['IT Operations', 'Monitoring STO', 'Inspeksi Genset', 'Base Unit PLC', 'Pelaporan Operasional'],
            highlights: ['IT Operations'],
        },
        {
            subtitle: 'Basis Data & Pengembangan Teknis',
            title: 'SQL, Basis Data Relasional & Rekayasa Web',
            desc: 'Mengelola dan merekapitulasi data operasional dengan kueri SQL (INNER JOIN, GROUP BY), merancang basis data MySQL/PostgreSQL, serta membangun aplikasi web Laravel dan integrasi Google Gemini AI.',
            skills: ['SQL (INNER JOIN, GROUP BY)', 'MySQL', 'PostgreSQL', 'Laravel & PHP', 'Google Gemini AI API'],
            highlights: ['SQL (INNER JOIN, GROUP BY)', 'Laravel & PHP'],
        },
        {
            subtitle: 'Non-Teknis & Kolaborasi',
            title: 'Komunikasi Lintas-Tim & Soft Skills',
            desc: 'Menjadi penghubung efektif antara kebutuhan operasional bisnis dan tim teknis pengembang, didukung kemampuan pemecahan masalah, kolaborasi tim, manajemen waktu, dan adaptabilitas.',
            skills: ['Komunikasi Lintas-Tim', 'Problem Solving', 'Kolaborasi Tim', 'Manajemen Waktu', 'Adaptabilitas'],
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="techstack">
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
                            Matriks Teknologi &amp; Kapabilitas
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Standar teknologi untuk sistem aplikasi web dan proses bisnis yang stabil dan terukur
                    </div>
                </motion.div>

                {/* 4-Category Matrix Grid with Spotlight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={cat.title}
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
                        >
                            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
                                <div>
                                    <div className="pb-3 mb-4 border-b border-[#1c202a] text-xs font-label-mono text-on-surface-subtle">
                                        {cat.subtitle}
                                    </div>

                                    <h3 className="font-headline-md font-bold text-lg sm:text-xl text-white mb-2 [text-wrap:balance]">
                                        {cat.title}
                                    </h3>

                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6 [text-wrap:pretty]">
                                        {cat.desc}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-[#1c202a]">
                                    <div className="flex flex-wrap gap-2">
                                        {cat.skills.map(skill => {
                                            const isHl = cat.highlights?.includes(skill);
                                            return (
                                                <span
                                                    key={skill}
                                                    className={`px-2.5 py-1 rounded text-xs font-label-mono ${isHl
                                                        ? 'bg-accent text-on-accent font-medium'
                                                        : 'bg-[#161922] border border-[#1c202a] text-white'
                                                        }`}
                                                >
                                                    {skill}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
