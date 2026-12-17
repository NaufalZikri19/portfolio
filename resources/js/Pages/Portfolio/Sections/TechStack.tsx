import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const TechStack: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const categories = [
        {
            subtitle: 'Analisis, ERP & Proses Bisnis',
            title: 'Analisis Bisnis, System Workflow & Odoo ERP',
            desc: 'Pemetaan alur proses bisnis dan konfigurasi modul Odoo ERP untuk produksi, stok, dan distribusi.',
            skills: ['Analisis Proses Bisnis', 'System Workflow', 'Odoo ERP', 'Supply Chain & POS', 'MS Office (Excel, Word, PPT)'],
            highlights: ['Analisis Proses Bisnis', 'Odoo ERP'],
        },
        {
            subtitle: 'Operasional TI & Infrastruktur',
            title: 'IT Operations & Infrastructure Monitoring',
            desc: 'Pemantauan operasional jaringan STO, inspeksi power backup genset, dan pemrograman dasar PLC.',
            skills: ['IT Operations', 'Monitoring STO', 'Inspeksi Genset', 'Base Unit PLC', 'Pelaporan Operasional'],
            highlights: ['IT Operations'],
        },
        {
            subtitle: 'Basis Data & Pengembangan Teknis',
            title: 'SQL, Basis Data Relasional & Rekayasa Web',
            desc: 'Pengolahan data SQL, perancangan MySQL/PostgreSQL, serta pengembangan Laravel dan Google Gemini AI.',
            skills: ['SQL (INNER JOIN, GROUP BY)', 'MySQL', 'PostgreSQL', 'Laravel & PHP', 'Google Gemini AI API'],
            highlights: ['SQL (INNER JOIN, GROUP BY)', 'Laravel & PHP'],
        },
        {
            subtitle: 'Non-Teknis & Kolaborasi',
            title: 'Komunikasi Lintas-Tim & Soft Skills',
            desc: 'Menjembatani kebutuhan operasional bisnis dengan tim pengembang secara terstruktur dan adaptif.',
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
                    className="border-b border-[#1c202a] pb-6 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight [text-wrap:balance]">
                            Matriks Teknologi &amp; Kapabilitas
                        </h2>
                    </div>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Standar teknologi untuk sistem aplikasi web dan proses bisnis yang stabil dan terukur
                    </p>
                </motion.div>

                {/* 2x2 Hairline Matrix Grid */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    className="rounded-xl border border-[#1c202a] bg-[#0f1117] overflow-hidden grid grid-cols-1 md:grid-cols-2"
                >
                    {categories.map((cat, idx) => {
                        const cellBorders = [
                            'border-b border-[#1c202a] md:border-r',
                            'border-b border-[#1c202a]',
                            'border-b md:border-b-0 border-[#1c202a] md:border-r',
                            '',
                        ][idx];

                        return (
                            <div
                                key={cat.title}
                                className={`p-6 sm:p-8 min-w-0 flex flex-col justify-between gap-5 ${cellBorders}`}
                            >
                                <div>
                                    <div className="text-xs font-label-mono text-accent font-medium mb-1.5">
                                        {cat.subtitle}
                                    </div>
                                    <h3 className="font-headline-md font-bold text-lg text-white mb-2 [text-wrap:balance]">
                                        {cat.title}
                                    </h3>
                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                        {cat.desc}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1c202a]">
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
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};
