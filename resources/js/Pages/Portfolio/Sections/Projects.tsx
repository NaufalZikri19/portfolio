import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { Project, ProjectsMap } from '@/types';
import { SpotlightCard, MagneticButton } from '@/Components/UI';

interface ProjectsProps {
    projects?: ProjectsMap;
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const gumbreg = projects?.gumbreg;
    const sirimby = projects?.sirimby;

    return (
        <section className="py-16 sm:py-24 relative" id="projects">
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
                            Proyek Pilihan
                        </h2>
                    </div>
                    <div className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        2 platform produksi live ter-deploy dengan metrik dan studi kasus terukur
                    </div>
                </motion.div>

                <div className="flex flex-col gap-12 sm:gap-14">
                    {/* Project 01: Sirimby Fresh Milk (ERP & Operational System Project) */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    >
                        <SpotlightCard className="overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                                {/* Content Column (Left on Desktop) */}
                                <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1c202a]">
                                    <div>
                                        {/* Header metadata */}
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#1c202a]">
                                            <span className="font-label-mono text-xs text-accent font-medium">
                                                {sirimby?.category || 'Proyek Implementasi ERP'}
                                            </span>
                                            <a
                                                href="https://sirimby.org/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center min-h-[44px] sm:min-h-0 -my-2 sm:my-0 text-xs font-label-mono text-on-surface-subtle hover:text-white transition-colors"
                                            >
                                                sirimby.org
                                            </a>
                                        </div>

                                        <h3 className="font-headline-md font-bold text-2xl sm:text-3xl text-white mb-2 [text-wrap:balance]">
                                            {sirimby?.title || 'Sirimby - Fresh Milk'}
                                        </h3>

                                        <div className="font-body-md text-sm text-accent mb-4">
                                            {sirimby?.subtitle ||
                                                'Business & System Process / Odoo ERP Implementation'}
                                        </div>

                                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6 [text-wrap:pretty]">
                                            {sirimby?.overview ||
                                                'Memetakan alur proses bisnis dan operasional harian peternakan susu sapi perah lokal serta merancang digitalisasi rantai pasok berbasis Odoo ERP. Menyusun struktur alur data dan konfigurasi modul operasional agar pencatatan produksi, stok, dan distribusi terintegrasi dalam satu sistem.'}
                                        </p>

                                        {/* Impact Banner */}
                                        <div className="p-3.5 rounded-lg bg-[#161922] border border-[#1c202a] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-label-mono">
                                            <span className="text-on-surface-subtle">Dampak Terukur:</span>
                                            <span className="text-white font-medium">
                                                {sirimby?.impact || 'Rekapitulasi Manual Turun 40% • Akurasi Stok 95%'}
                                            </span>
                                        </div>

                                        {/* Tech Chips */}
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {(sirimby?.tech || ['Odoo ERP', 'PostgreSQL', 'Python', 'Supply Chain', 'Point of Sale (POS)']).map(tech => (
                                                <span
                                                    key={tech}
                                                    className={`px-2.5 py-1 rounded text-xs font-label-mono ${
                                                        tech.includes('Odoo')
                                                            ? 'bg-accent text-on-accent font-medium'
                                                            : 'bg-[#161922] border border-[#1c202a] text-white'
                                                    }`}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1c202a]">
                                        <MagneticButton href="https://sirimby.org/" target="_blank" rel="noopener noreferrer">
                                            <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors shadow-[0_0_16px_rgba(155,184,255,0.15)]">
                                                Kunjungi Website
                                            </span>
                                        </MagneticButton>
                                        <MagneticButton href="/project/sirimby">
                                            <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#161922] text-white border border-[#1c202a] hover:border-[#282d3b] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors">
                                                Lihat Studi Kasus
                                            </span>
                                        </MagneticButton>
                                    </div>
                                </div>

                                {/* Screenshot Column (Right on Desktop) */}
                                <div className="lg:col-span-6 bg-[#08090c] p-4 sm:p-6 lg:p-8 flex items-center justify-center">
                                    <a href="https://sirimby.org/" target="_blank" rel="noopener noreferrer" className="block w-full group">
                                        <img
                                            alt="Tampilan antarmuka Sirimby Fresh Milk"
                                            className="w-full h-auto rounded border border-[#1c202a] object-contain transition-all duration-300 group-hover:border-[#282d3b] group-hover:scale-[1.01]"
                                            src="/images/sirimby.png"
                                            width="1024"
                                            height="465"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </a>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.div>

                    {/* Project 02: GumbregQuickBook (System Architecture & End-to-End Implementation) */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    >
                        <SpotlightCard className="overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                                {/* Screenshot Column (Left on Desktop) */}
                                <div className="lg:col-span-6 order-2 lg:order-1 bg-[#08090c] p-4 sm:p-6 lg:p-8 flex items-center justify-center border-t lg:border-t-0 lg:border-r border-[#1c202a]">
                                    <a href="https://gumbreg.my.id/" target="_blank" rel="noopener noreferrer" className="block w-full group">
                                        <img
                                            alt="Tampilan antarmuka GumbregQuickBook"
                                            className="w-full h-auto rounded border border-[#1c202a] object-contain transition-all duration-300 group-hover:border-[#282d3b] group-hover:scale-[1.01]"
                                            src="/images/gumbreg.png"
                                            width="1024"
                                            height="464"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </a>
                                </div>

                                {/* Content Column (Right on Desktop) */}
                                <div className="lg:col-span-6 order-1 lg:order-2 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                                    <div>
                                        {/* Header metadata */}
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#1c202a]">
                                            <span className="font-label-mono text-xs text-accent font-medium">
                                                {gumbreg?.category || 'Proyek Sistem End-to-End'}
                                            </span>
                                            <a
                                                href="https://gumbreg.my.id/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center min-h-[44px] sm:min-h-0 -my-2 sm:my-0 text-xs font-label-mono text-on-surface-subtle hover:text-white transition-colors"
                                            >
                                                gumbreg.my.id
                                            </a>
                                        </div>

                                        <h3 className="font-headline-md font-bold text-2xl sm:text-3xl text-white mb-2 [text-wrap:balance]">
                                            {gumbreg?.title || 'GumbregQuickBook'}
                                        </h3>

                                        <div className="font-body-md text-sm text-accent mb-4">
                                            {gumbreg?.subtitle || 'System Architecture & End-to-End Implementation (AI Chatbot)'}
                                        </div>

                                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6 [text-wrap:pretty]">
                                            {gumbreg?.overview ||
                                                'Merancang alur reservasi lapangan tenis, logika validasi pencegahan bentrok jadwal, serta arsitektur sistem dan basis data relasional (MySQL) menggunakan Laravel. Mengintegrasikan asisten percakapan berbasis Google Gemini AI untuk menangani informasi dan pemesanan secara otomatis.'}
                                        </p>

                                        {/* Impact Banner */}
                                        <div className="p-3.5 rounded-lg bg-[#161922] border border-[#1c202a] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-label-mono">
                                            <span className="text-on-surface-subtle">Dampak Terukur:</span>
                                            <span className="text-white font-medium">
                                                {gumbreg?.impact || '0% Konflik Jadwal • Beban Admin Turun 60%'}
                                            </span>
                                        </div>

                                        {/* Tech Chips */}
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {(gumbreg?.tech || ['Laravel', 'MySQL', 'Google Gemini AI', 'System Workflow', 'Tailwind CSS']).map(tech => (
                                                <span
                                                    key={tech}
                                                    className={`px-2.5 py-1 rounded text-xs font-label-mono ${
                                                        tech.includes('Gemini')
                                                            ? 'bg-accent text-on-accent font-medium'
                                                            : 'bg-[#161922] border border-[#1c202a] text-white'
                                                    }`}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1c202a]">
                                        <MagneticButton href="https://gumbreg.my.id/" target="_blank" rel="noopener noreferrer">
                                            <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors shadow-[0_0_16px_rgba(155,184,255,0.15)]">
                                                Kunjungi Website
                                            </span>
                                        </MagneticButton>
                                        <MagneticButton href="/project/gumbreg">
                                            <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#161922] text-white border border-[#1c202a] hover:border-[#282d3b] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors">
                                                Lihat Studi Kasus
                                            </span>
                                        </MagneticButton>
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
