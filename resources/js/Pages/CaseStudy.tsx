import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'framer-motion';
import { AppLayout } from '@/Layouts/AppLayout';
import { CaseStudyPageProps } from '@/types';
import { MagneticButton } from '@/Components/UI';

export default function CaseStudy({ project, nextProject }: CaseStudyPageProps) {
    const shouldReduceMotion = Boolean(useReducedMotion());
    if (!project) {
        return (
            <AppLayout>
                <Head>
                    <title>Studi Kasus Tidak Ditemukan</title>
                </Head>
                <section className="py-24 px-4 text-center max-w-xl mx-auto">
                    <h1 className="font-headline-md font-bold text-2xl sm:text-3xl text-[#111318] mb-3 [text-wrap:balance]">
                        Studi Kasus Tidak Ditemukan
                    </h1>
                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 [text-wrap:pretty]">
                        Data proyek yang diminta tidak tersedia atau telah dipindahkan.
                    </p>
                    <Link
                        href="/#projects"
                        className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors"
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
            <section className="relative pt-10 md:pt-28 pb-10 md:pb-12 border-b border-[#e4e2dc] bg-[#fafaf8]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    {/* Breadcrumb Navigation */}
                    <motion.nav
                        aria-label="Breadcrumb"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.4 }}
                        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-label-mono"
                    >
                        <Link href="/" className="inline-flex items-center min-h-[44px] lg:min-h-0 text-on-surface-subtle hover:text-[#111318] transition-colors">
                            Beranda
                        </Link>
                        <span aria-hidden="true" className="text-[#cbc7be]">/</span>
                        <Link href="/#projects" className="inline-flex items-center min-h-[44px] lg:min-h-0 text-on-surface-subtle hover:text-[#111318] transition-colors">
                            Proyek
                        </Link>
                        <span aria-hidden="true" className="text-[#cbc7be]">/</span>
                        <span className="text-accent font-medium">{project.title}</span>
                    </motion.nav>

                    {/* Header Info */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45, delay: shouldReduceMotion ? 0 : 0.08 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#e4e2dc]"
                    >
                        <div className="lg:col-span-8 min-w-0">
                            <div className="inline-flex items-center gap-2 mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                <span className="font-label-mono text-xs text-accent font-medium">
                                    {project.category}
                                </span>
                            </div>

                            <h1 className="font-headline-md font-bold text-3xl sm:text-4xl md:text-5xl text-[#111318] tracking-tight mb-3 [text-wrap:balance]">
                                {project.title}
                            </h1>

                            <p className="font-body-md text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-3xl [text-wrap:pretty]">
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
                                    <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors w-full sm:w-auto">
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
                        transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, delay: shouldReduceMotion ? 0 : 0.15 }}
                        className="pt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-label-mono"
                    >
                        <span className="text-on-surface-subtle mr-1">Teknologi:</span>
                        {project.tech.map((tech, idx) => (
                            <React.Fragment key={tech}>
                                {idx > 0 && <span aria-hidden="true" className="text-[#cbc7be]">·</span>}
                                <span className="text-[#111318] font-medium">{tech}</span>
                            </React.Fragment>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Screenshot Frame */}
            <section className="py-10 bg-[#f3f2ee] border-b border-[#e4e2dc]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="rounded-xl border border-[#e4e2dc] bg-white p-2 sm:p-4"
                    >
                        {project.url ? (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block rounded-lg overflow-hidden border border-[#e4e2dc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                title="Buka website produksi live"
                            >
                                <img
                                    src={imageSrc}
                                    alt={`Tampilan antarmuka ${project.title}`}
                                    width={imageWidth}
                                    height={imageHeight}
                                    loading="eager"
                                    decoding="async"
                                    className="w-full h-auto block object-contain transition-opacity hover:opacity-95"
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
                                className="w-full h-auto block rounded-lg border border-[#e4e2dc] object-contain"
                            />
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Editorial Case Study Breakdown */}
            <section className="py-14 md:py-20 bg-[#fafaf8]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="divide-y divide-[#e4e2dc] border-b border-[#e4e2dc]">
                        {/* 01 Overview */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                        >
                            <div className="md:col-span-4">
                                <span className="font-label-mono text-xs text-accent font-semibold tabular-nums block mb-1">
                                    01
                                </span>
                                <h2 className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tracking-tight [text-wrap:balance]">
                                    Ringkasan Arsitektur &amp; Tujuan
                                </h2>
                            </div>
                            <div className="md:col-span-8">
                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                    {project.overview}
                                </p>
                            </div>
                        </motion.div>

                        {/* 02 Challenge */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                        >
                            <div className="md:col-span-4">
                                <span className="font-label-mono text-xs text-accent font-semibold tabular-nums block mb-1">
                                    02
                                </span>
                                <h2 className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tracking-tight [text-wrap:balance]">
                                    Tantangan &amp; Kendala Operasional
                                </h2>
                            </div>
                            <div className="md:col-span-8">
                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                    {project.challenge}
                                </p>
                            </div>
                        </motion.div>

                        {/* 03 Solution */}
                        <motion.div
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                        >
                            <div className="md:col-span-4">
                                <span className="font-label-mono text-xs text-accent font-semibold tabular-nums block mb-1">
                                    03
                                </span>
                                <h2 className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tracking-tight [text-wrap:balance]">
                                    Solusi Teknis yang Diterapkan
                                </h2>
                            </div>
                            <div className="md:col-span-8">
                                <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                    {project.solution}
                                </p>

                                {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                                    <div className="mt-6 pt-6 border-t border-[#e4e2dc] grid grid-cols-1 sm:grid-cols-3 gap-5">
                                        {project.architectureHighlights.map(item => (
                                            <div key={item.label} className="min-w-0">
                                                <div className="font-label-mono text-xs text-accent font-medium mb-1">
                                                    {item.label}
                                                </div>
                                                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed [text-wrap:pretty]">
                                                    {item.detail}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* 04 Impact Highlight */}
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: shouldReduceMotion ? 0.25 : 0.45 }}
                        className="mt-8 rounded-xl border border-[#e4e2dc] bg-[#f3f2ee] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                    >
                        <div className="md:col-span-4">
                            <span className="font-label-mono text-xs text-accent font-semibold tabular-nums block mb-1">
                                04
                            </span>
                            <h2 className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] tracking-tight [text-wrap:balance]">
                                Dampak &amp; Hasil Terukur
                            </h2>
                        </div>
                        <div className="md:col-span-8">
                            <p className="font-body-md text-sm sm:text-base text-[#111318] font-medium leading-relaxed tabular-nums [text-wrap:pretty]">
                                {project.impact}
                            </p>
                        </div>
                    </motion.div>

                    {/* Sibling Case Study Switcher */}
                    {nextProject && (
                        <div className="mt-8">
                            <Link
                                href={`/project/${nextProject.slug}`}
                                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#e4e2dc] bg-white hover:border-[#cbc7be] p-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                <div className="min-w-0">
                                    <span className="font-label-mono text-xs text-on-surface-subtle block mb-1">
                                        Studi Kasus Berikutnya • {nextProject.category}
                                    </span>
                                    <span className="font-headline-md font-bold text-lg sm:text-xl text-[#111318] group-hover:text-accent transition-colors [text-wrap:balance]">
                                        {nextProject.title}
                                    </span>
                                </div>
                                <span className="font-label-mono text-xs text-accent font-medium shrink-0">
                                    Buka Studi Kasus
                                </span>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom Call to Action */}
            <section className="py-16 bg-[#fafaf8] border-t border-[#e4e2dc]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="font-headline-md font-bold text-2xl sm:text-3xl text-[#111318] tracking-tight mb-8 [text-wrap:balance]">
                        Tertarik Membahas Studi Kasus Ini Lebih Lanjut?
                    </h3>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <MagneticButton href="/#contact" strength={0.2}>
                            <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors">
                                Hubungi Saya
                            </span>
                        </MagneticButton>
                        <MagneticButton href="/#projects" strength={0.18}>
                            <span className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-[#111318] border border-[#e4e2dc] hover:border-[#cbc7be] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors">
                                Kembali ke Proyek
                            </span>
                        </MagneticButton>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
