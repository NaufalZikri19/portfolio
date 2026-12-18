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

    const workflowSteps = [
        {
            step: '01',
            title: 'Pemetaan Bisnis',
            detail: 'Identifikasi hambatan operasional dan perumusan spesifikasi fungsional sistem.',
        },
        {
            step: '02',
            title: 'Struktur Data & ERP',
            detail: 'Perancangan skema SQL, konfigurasi modul Odoo ERP, atau integrasi Laravel & AI.',
        },
        {
            step: '03',
            title: 'Validasi Operasional',
            detail: 'Uji kestabilan di lingkungan produksi dan evaluasi efisiensi terukur.',
        },
    ];

    return (
        <section className="py-12 sm:py-20 lg:py-24 border-b border-[#e4e2dc]" id="techstack">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="border-b border-[#e4e2dc] pb-5 mb-2 sm:pb-6 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4"
                >
                    <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-[#111318] tracking-tight [text-wrap:balance]">
                        Kapabilitas &amp; Pendekatan Kerja
                    </h2>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm leading-relaxed">
                        Teknologi, keahlian operasional, dan alur eksekusi dari pemetaan hingga validasi produksi
                    </p>
                </motion.div>

                {/* Card-free 2x2 Hairline Editorial Specification Matrix */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="grid grid-cols-1 md:grid-cols-2 border-b border-[#e4e2dc]"
                >
                    {categories.map((cat, idx) => {
                        const cellBorders = [
                            'border-b border-[#e4e2dc] md:border-r md:pr-10',
                            'border-b border-[#e4e2dc] md:pl-10',
                            'border-b md:border-b-0 border-[#e4e2dc] md:border-r md:pr-10',
                            'md:pl-10',
                        ][idx];

                        return (
                            <div
                                key={cat.title}
                                className={`py-6 sm:py-8 min-w-0 flex flex-col justify-between gap-4 sm:gap-5 ${cellBorders}`}
                            >
                                <div>
                                    <div className="text-xs font-label-mono text-accent font-medium mb-1.5">
                                        {cat.subtitle}
                                    </div>
                                    <h3 className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] mb-2 [text-wrap:balance]">
                                        {cat.title}
                                    </h3>
                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                        {cat.desc}
                                    </p>
                                </div>

                                <div className="pt-3.5 sm:pt-4 border-t border-[#e4e2dc] font-label-mono text-xs leading-relaxed text-[#111318]">
                                    {cat.skills.map((skill, sIdx) => {
                                        const isHl = cat.highlights?.includes(skill);
                                        return (
                                            <React.Fragment key={skill}>
                                                {sIdx > 0 && (
                                                    <span aria-hidden="true" className="text-[#cbc7be] mx-1.5">
                                                        ·
                                                    </span>
                                                )}
                                                <span className={isHl ? 'text-accent font-semibold' : ''}>
                                                    {skill}
                                                </span>
                                            </React.Fragment>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>

                {/* Integrated 3-Step Execution Approach */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="mt-8 rounded-xl border border-[#e4e2dc] bg-[#f3f2ee] p-5 sm:p-7"
                >
                    <div className="font-label-mono text-xs text-on-surface-subtle uppercase tracking-wider mb-4">
                        Alur Kerja Sistem
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                        {workflowSteps.map(phase => (
                            <div key={phase.step} className="min-w-0 flex items-start gap-3">
                                <span className="font-label-mono text-xs font-semibold text-accent tabular-nums pt-0.5 shrink-0">
                                    {phase.step}
                                </span>
                                <div className="min-w-0">
                                    <h3 className="font-headline-md font-semibold text-sm text-[#111318] [text-wrap:balance]">
                                        {phase.title}
                                    </h3>
                                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mt-1 [text-wrap:pretty]">
                                        {phase.detail}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
