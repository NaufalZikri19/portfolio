import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/Components/UI';

export const TechStack: React.FC = () => {
    const categories = [
        {
            subtitle: 'Sistem & Basis Data',
            title: 'Backend & Arsitektur Basis Data',
            desc: 'Merancang fondasi server yang kokoh, arsitektur MVC modular, keamanan otorisasi Role-Based Access Control (RBAC), serta pemodelan skema relasional dengan kueri SQL teroptimasi.',
            skills: ['Laravel', 'PHP 8.2+', 'MySQL Relational', 'PostgreSQL', 'RESTful API'],
        },
        {
            subtitle: 'Otomasi & Kecerdasan Sistem',
            title: 'Integrasi AI & Enterprise ERP',
            desc: 'Menghubungkan model AI untuk layanan informasi otomatis 24/7 dan mengkustomisasi alur ERP Odoo untuk digitalisasi rantai pasok, manajemen inventaris, dan transaksi kasir (POS).',
            skills: ['Google Gemini AI', 'Odoo ERP', 'Python', 'Chatbot Workflow', 'POS Integration'],
            highlights: ['Google Gemini AI', 'Odoo ERP'],
        },
        {
            subtitle: 'Antarmuka Pengguna Modern',
            title: 'Frontend & Rekayasa Antarmuka',
            desc: 'Mengutamakan kecepatan muat, tata letak responsif ramah mobile, arsitektur komponen React modular, serta kepatuhan standar kontras tinggi untuk kenyamanan membaca.',
            skills: ['React & TSX', 'Inertia.js', 'Tailwind CSS', 'Framer Motion', 'Vite Bundler', 'Semantic HTML5'],
            highlights: ['React & TSX', 'Inertia.js'],
        },
        {
            subtitle: 'Alur Kerja & Perkakas',
            title: 'Alat Pengembangan & Operasional',
            desc: 'Disiplin version control, simulasi server pengembangan lokal, pengujian endpoint API terisolasi, serta pengolahan dan rekapitulasi data bisnis terstruktur.',
            skills: ['Git & GitHub', 'Laragon Server', 'Postman API', 'Advanced MS Excel', 'Linux Bash'],
        },
    ];

    return (
        <section className="py-16 sm:py-24 relative" id="techstack">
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
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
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
