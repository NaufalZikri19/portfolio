import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'framer-motion';
import { AppLayout } from '@/Layouts/AppLayout';
import { CaseStudyPageProps } from '@/types';
import { SpotlightCard, MagneticButton } from '@/Components/UI';

export default function CaseStudy({ project, nextProject }: CaseStudyPageProps) {
    const shouldReduceMotion = Boolean(useReducedMotion());
    if (!project) {
        return (
            <AppLayout>
                <Head>
                    <title>Studi Kasus Tidak Ditemukan</title>
                </Head>
                <section className="py-24 px-4 text-center max-w-xl mx-auto">
                    <h1 className="font-headline-md font-bold text-2xl sm:text-3xl text-white mb-3 [text-wrap:balance]">
                        Studi Kasus Tidak Ditemukan
                    </h1>
                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 [text-wrap:pretty]">
                        Data proyek yang diminta tidak tersedia atau telah dipindahkan.
                    </p>
                    <Link
                        href="/#projects"
                        className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors"
                    >
                        Kembali ke Proyek Pilihan
                    </Link>
                </section>
            </AppLayout>
        );
    }

    const imageSrc = `/${project.image.replace(/^\//, '')}`;
    const imageWidth = project.imageWidth || 1024;
    const imageHeight = project.imageHeight || 465;

    return (
        <AppLayout>
            <Head>
                <title>{`${project.title} — Studi Kasus Rekayasa Sistem`}</title>
                <meta name="description" content={project.overview} />
            </Head>

            {/* Case Study Hero */}
            <section className="relative pt-10 md:pt-28 pb-10 md:pb-12 overflow-hidden border-b border-[#1c202a] bg-[#08090c]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    {/* Breadcrumb Navigation */}
                    <motion.nav
                        aria-label="Breadcrumb"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.4 }}
                        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-label-mono"
                    >
                        <Link href="/" className="inline-flex items-center min-h-[44px] md:min-h-0 text-on-surface-subtle hover:text-white transition-colors">
                            Beranda
                        </Link>
                        <span aria-hidden="true" className="text-on-surface-subtle">/</span>
                        <Link href="/#projects" className="inline-flex items-center min-h-[44px] md:min-h-0 text-on-surface-subtle hover:text-white transition-colors">
                            Proyek
                        </Link>
                        <span aria-hidden="true" className="text-on-surface-subtle">/</span>
                        <span className="text-accent font-medium">{project.title}</span>
                    </motion.nav>

                    {/* Header Info */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#1c202a]"
                    >
                        <div className="lg:col-span-8 min-w-0">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f1117] border border-[#1c202a] mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                <span className="font-label-mono text-xs text-accent font-medium">
                                    {project.category}
                                </span>
                            </div>

                            <h1 className="font-headline-md font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-3 [text-wrap:balance]">
                                {project.title}
                            </h1>

                            <p className="font-body-md text-base sm:text-lg text-accent leading-relaxed max-w-3xl [text-wrap:pretty]">
                                {project.subtitle}
                            </p>
                        </div>

                        <div className="lg:col-span-4 min-w-0 flex flex-col lg:items-end gap-3">
                            {project.url && (
                                <MagneticButton
                                    fullWidth
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    strength={0.2}
                                >
                                    <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors w-full sm:w-auto shadow-[0_0_16px_rgba(155,184,255,0.18)]">
                                        Kunjungi Website Live
                                    </span>
                                </MagneticButton>
                            )}
                            <div className="text-xs font-label-mono text-on-surface-subtle">
                                Analisis &amp; Implementasi oleh Naufal Zikri Hilmy
                            </div>
                        </div>
                    </motion.div>

                    {/* Tech Stack Specifications */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: shouldReduceMotion ? 0.2 : 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
                        className="pt-6 flex flex-wrap items-center gap-2"
                    >
                        <span className="font-label-mono text-xs text-on-surface-subtle mr-2">Teknologi:</span>
                        {project.tech.map(tech => (
                            <span
                                key={tech}
                                className="px-2.5 py-1 rounded text-xs font-label-mono bg-[#0f1117] border border-[#1c202a] text-white"
                            >
                                {tech}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Screenshot Frame */}
            <section className="py-10 bg-[#08090c] border-b border-[#1c202a]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                    >
                        <SpotlightCard className="p-2 sm:p-4 shadow-xl">
                            {project.url ? (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                    title="Buka website produksi live"
                                >
                                    <img
                                        src={imageSrc}
                                        alt={`Tampilan antarmuka ${project.title}`}
                                        width={imageWidth}
                                        height={imageHeight}
                                        loading="eager"
                                        decoding="async"
                                        className="w-full h-auto rounded border border-[#1c202a] object-contain transition-opacity hover:opacity-95"
                                    />
                                </a>
                            ) : (
                                <img
                                    src={imageSrc}
                                    alt={`Tampilan antarmuka ${project.title}`}
                                    width={imageWidth}
                                    height={imageHeight}
                                    loading="eager"
                                    decoding="async"
                                    className="w-full h-auto rounded border border-[#1c202a] object-contain"
                                />
                            )}
                        </SpotlightCard>
                    </motion.div>
                </div>
            </section>

            {/* Case Study Ledger Breakdown */}
            <section className="py-14 md:py-20 bg-[#08090c]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
                    {/* 01 Overview */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                        className="rounded-xl border border-[#1c202a] bg-[#0f1117] p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1c202a]">
                            <span className="font-headline-md font-bold text-base text-accent tabular-nums">01</span>
                            <h2 className="font-headline-md font-bold text-lg sm:text-xl text-white tracking-tight [text-wrap:balance]">
                                Ringkasan Arsitektur &amp; Tujuan
                            </h2>
                        </div>
                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            {project.overview}
                        </p>
                    </motion.div>

                    {/* 02 Challenge */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                        className="rounded-xl border border-[#1c202a] bg-[#0f1117] p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1c202a]">
                            <span className="font-headline-md font-bold text-base text-accent tabular-nums">02</span>
                            <h2 className="font-headline-md font-bold text-lg sm:text-xl text-white tracking-tight [text-wrap:balance]">
                                Tantangan &amp; Kendala Operasional
                            </h2>
                        </div>
                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            {project.challenge}
                        </p>
                    </motion.div>

                    {/* 03 Solution */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                        className="rounded-xl border border-[#1c202a] bg-[#0f1117] p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1c202a]">
                            <span className="font-headline-md font-bold text-base text-accent tabular-nums">03</span>
                            <h2 className="font-headline-md font-bold text-lg sm:text-xl text-white tracking-tight [text-wrap:balance]">
                                Solusi Teknis yang Diterapkan
                            </h2>
                        </div>
                        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                            {project.solution}
                        </p>

                        {/* Structured Workflow / Architecture Breakdown */}
                        {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                            <div className="mt-6 pt-6 border-t border-[#1c202a] grid grid-cols-1 md:grid-cols-3 gap-5">
                                {project.architectureHighlights.map(item => (
                                    <div key={item.label} className="min-w-0">
                                        <div className="font-label-mono text-xs text-accent font-medium mb-1">
                                            {item.label}
                                        </div>
                                        <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                            {item.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* 04 Impact */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                        className="rounded-xl border border-[#1c202a] bg-[#161922] p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1c202a]">
                            <span className="font-headline-md font-bold text-base text-accent tabular-nums">04</span>
                            <h2 className="font-headline-md font-bold text-lg sm:text-xl text-white tracking-tight [text-wrap:balance]">
                                Dampak &amp; Hasil Terukur
                            </h2>
                        </div>
                        <p className="font-body-md text-sm sm:text-base text-white leading-relaxed tabular-nums [text-wrap:pretty]">
                            {project.impact}
                        </p>
                    </motion.div>

                    {/* Sibling Case Study Switcher */}
                    {nextProject && (
                        <div className="pt-2">
                            <Link
                                href={`/project/${nextProject.slug}`}
                                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#1c202a] bg-[#0f1117] hover:border-[#282d3b] p-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                <div className="min-w-0">
                                    <span className="font-label-mono text-xs text-on-surface-subtle block mb-1">
                                        Studi Kasus Berikutnya • {nextProject.category}
                                    </span>
                                    <span className="font-headline-md font-bold text-lg sm:text-xl text-white group-hover:text-accent transition-colors">
                                        {nextProject.title}
                                    </span>
                                </div>
                                <span className="font-label-mono text-xs text-accent shrink-0">
                                    Buka Studi Kasus
                                </span>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom Call to Action */}
            <section className="py-16 bg-[#08090c] border-t border-[#1c202a]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="font-headline-md font-bold text-2xl sm:text-3xl text-white tracking-tight mb-8 [text-wrap:balance]">
                        Tertarik Membahas Studi Kasus Ini Lebih Lanjut?
                    </h3>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <MagneticButton href="/#contact" strength={0.25}>
                            <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors shadow-[0_0_16px_rgba(155,184,255,0.2)]">
                                Hubungi Saya
                            </span>
                        </MagneticButton>
                        <MagneticButton href="/#projects" strength={0.2}>
                            <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0f1117] text-white border border-[#1c202a] hover:border-[#282d3b] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors">
                                Kembali ke Proyek
                            </span>
                        </MagneticButton>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
