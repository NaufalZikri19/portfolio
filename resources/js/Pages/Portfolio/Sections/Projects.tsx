import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Project, ProjectsMap } from '@/types';
import { MagneticButton } from '@/Components/UI';

interface ProjectsProps {
    projects?: ProjectsMap;
}

interface ProjectShowcaseItem {
    key: string;
    slug: string;
    data: Project;
    fallbackWidth: number;
    fallbackHeight: number;
    primaryTechMatch: string;
}

const DEFAULT_PROJECTS: Record<'sirimby' | 'gumbreg', Project> = {
    sirimby: {
        title: 'Sirimby - Fresh Milk',
        subtitle: 'Business & System Process / Odoo ERP Implementation',
        category: 'Proyek Implementasi ERP',
        image: 'images/sirimby.jpg',
        overview:
            'Memetakan alur proses bisnis dan operasional harian peternakan susu sapi perah lokal serta merancang digitalisasi rantai pasok berbasis Odoo ERP agar pencatatan produksi, stok, dan distribusi terintegrasi dalam satu sistem.',
        challenge: '',
        solution: '',
        impact: 'Rekapitulasi Manual Turun 40% • Akurasi Stok 95%',
        tech: ['Odoo ERP', 'PostgreSQL', 'Python', 'Supply Chain', 'Point of Sale (POS)'],
        url: 'https://sirimby.org/',
    },
    gumbreg: {
        title: 'GumbregQuickBook',
        subtitle: 'System Architecture & End-to-End Implementation (AI Chatbot)',
        category: 'Proyek Sistem End-to-End',
        image: 'images/gumbreg.png',
        overview:
            'Merancang alur reservasi lapangan tenis, logika validasi pencegahan bentrok jadwal, serta arsitektur basis data relasional (MySQL) menggunakan Laravel, dilengkapi asisten percakapan Google Gemini AI untuk pemesanan otomatis.',
        challenge: '',
        solution: '',
        impact: '0% Konflik Jadwal • Beban Admin Turun 60%',
        tech: ['Laravel', 'MySQL', 'Google Gemini AI', 'System Workflow', 'Tailwind CSS'],
        url: 'https://gumbreg.my.id/',
    },
};

function getSafeDomain(url?: string): string {
    if (!url) return '';
    try {
        return new URL(url).hostname.replace(/^www\./, '');
    } catch {
        return url;
    }
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
    const shouldReduceMotion = Boolean(useReducedMotion());

    const items: ProjectShowcaseItem[] = [
        {
            key: 'sirimby',
            slug: 'sirimby',
            data: { ...DEFAULT_PROJECTS.sirimby, ...projects?.sirimby },
            fallbackWidth: 1024,
            fallbackHeight: 465,
            primaryTechMatch: 'Odoo',
        },
        {
            key: 'gumbreg',
            slug: 'gumbreg',
            data: { ...DEFAULT_PROJECTS.gumbreg, ...projects?.gumbreg },
            fallbackWidth: 1024,
            fallbackHeight: 464,
            primaryTechMatch: 'Gemini',
        },
    ];

    return (
        <section className="py-12 sm:py-20 lg:py-24 border-b border-[#e4e2dc]" id="projects">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Section Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                    className="border-b border-[#e4e2dc] pb-5 mb-8 sm:pb-6 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4"
                >
                    <h2 className="font-headline-md font-bold text-2xl sm:text-3xl md:text-4xl text-[#111318] tracking-tight [text-wrap:balance]">
                        Proyek Pilihan
                    </h2>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm leading-relaxed">
                        2 platform produksi live ter-deploy dengan metrik dan studi kasus terukur
                    </p>
                </motion.div>

                <div className="flex flex-col gap-8 sm:gap-12">
                    {items.map(({ key, slug, data, fallbackWidth, fallbackHeight, primaryTechMatch }) => {
                        const imageSrc = data.image
                            ? `/${data.image.replace(/^\//, '')}`
                            : `/images/${key}.png`;
                        const liveUrl = data.url?.trim() || '';
                        const domainLabel = getSafeDomain(liveUrl);

                        const imageElement = (
                            <img
                                alt={`Tampilan antarmuka ${data.title}`}
                                className="w-full h-auto block object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:[@media(hover:hover)]:group-hover:scale-100"
                                src={imageSrc}
                                width={data.imageWidth || fallbackWidth}
                                height={data.imageHeight || fallbackHeight}
                                loading="lazy"
                                decoding="async"
                            />
                        );

                        return (
                            <motion.article
                                key={key}
                                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                                className="rounded-xl border border-[#e4e2dc] bg-white overflow-hidden transition-colors duration-200 hover:border-[#cbc7be]"
                            >
                                {/* Option A Top: Full-Width Landscape Visual Showcase */}
                                <div className="bg-[#f3f2ee] border-b border-[#e4e2dc] p-2.5 sm:p-5 lg:p-6">
                                    {liveUrl ? (
                                        <a
                                            href={liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Buka website live ${data.title}`}
                                            className="block w-full overflow-hidden rounded-lg border border-[#e4e2dc] bg-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                        >
                                            {imageElement}
                                        </a>
                                    ) : (
                                        <div className="block w-full overflow-hidden rounded-lg border border-[#e4e2dc] bg-white">
                                            {imageElement}
                                        </div>
                                    )}
                                </div>

                                {/* Option A Bottom: Balanced 2-Column Editorial Breakdown */}
                                <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                                    {/* Left Column (7 cols): Identity & Narrative */}
                                    <div className="lg:col-span-7 min-w-0">
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-[#e4e2dc]">
                                            <span className="font-label-mono text-xs text-accent font-medium">
                                                {data.category}
                                            </span>
                                            {domainLabel && (
                                                <a
                                                    href={liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center min-h-[44px] lg:min-h-0 -my-2 lg:my-0 text-xs font-label-mono text-on-surface-subtle hover:text-[#111318] underline underline-offset-4 transition-colors"
                                                >
                                                    {domainLabel}
                                                </a>
                                            )}
                                        </div>

                                        <h3 className="font-headline-md font-bold text-xl sm:text-3xl text-[#111318] mb-1.5 [text-wrap:balance]">
                                            {data.title}
                                        </h3>

                                        <div className="font-body-md text-sm text-accent font-medium mb-3 sm:mb-4 [text-wrap:pretty]">
                                            {data.subtitle}
                                        </div>

                                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-[65ch] [text-wrap:pretty]">
                                            {data.overview}
                                        </p>
                                    </div>

                                    {/* Right Column (5 cols): Impact, Tech Stack & Actions */}
                                    <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-4 sm:gap-5 lg:border-l lg:border-[#e4e2dc] lg:pl-8">
                                        {/* Impact Strip */}
                                        <div className="p-3.5 sm:p-4 rounded-lg bg-[#f3f2ee] border border-[#e4e2dc] flex flex-col gap-1 text-xs font-label-mono">
                                            <span className="text-on-surface-subtle">Dampak Terukur</span>
                                            <span className="text-[#111318] font-semibold leading-relaxed tabular-nums">
                                                {data.impact}
                                            </span>
                                        </div>

                                        {/* Clean Typographic Tech Specification */}
                                        <div className="min-w-0">
                                            <div className="font-label-mono text-xs text-on-surface-subtle mb-1.5">
                                                Teknologi Utama
                                            </div>
                                            <div className="font-label-mono text-xs leading-relaxed text-[#111318]">
                                                {data.tech.map((tech, idx) => (
                                                    <React.Fragment key={tech}>
                                                        {idx > 0 && (
                                                            <span aria-hidden="true" className="text-[#cbc7be] mx-1.5">
                                                                ·
                                                            </span>
                                                        )}
                                                        <span className={tech.includes(primaryTechMatch) ? 'text-accent font-semibold' : ''}>
                                                            {tech}
                                                        </span>
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#e4e2dc]">
                                            {liveUrl && (
                                                <MagneticButton href={liveUrl} target="_blank" rel="noopener noreferrer">
                                                    <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors">
                                                        Kunjungi Website
                                                    </span>
                                                </MagneticButton>
                                            )}
                                            <MagneticButton href={`/project/${slug}`}>
                                                <span className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-[#111318] border border-[#e4e2dc] hover:border-[#cbc7be] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors">
                                                    Lihat Studi Kasus
                                                </span>
                                            </MagneticButton>
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
