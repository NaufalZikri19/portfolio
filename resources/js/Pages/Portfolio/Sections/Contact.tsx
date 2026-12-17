import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { SpotlightCard, MagneticButton } from '@/Components/UI';

const EMAIL_ADDRESS = 'naufal.zikri19@gmail.com';
const MAILTO_HREF = `mailto:${EMAIL_ADDRESS}?subject=Inquiry%20Rekrutmen%20%2F%20Proyek%20-%20Naufal%20Zikri`;

export const Contact: React.FC = () => {
    const shouldReduceMotion = Boolean(useReducedMotion());
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 2200);
        return () => clearTimeout(timer);
    }, [copied]);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL_ADDRESS);
            setCopied(true);
        } catch {
            // Fallback for restricted clipboard contexts
            const input = document.createElement('input');
            input.value = EMAIL_ADDRESS;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            setCopied(true);
        }
    };

    return (
        <section className="py-16 sm:py-24 relative" id="contact">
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
                            Komunikasi &amp; Kolaborasi
                        </h2>
                    </div>
                    <p className="font-label-mono text-xs text-on-surface-subtle md:text-right max-w-sm">
                        Terbuka untuk posisi Business Analyst, System Analyst, ERP Specialist, &amp; IT Operations
                    </p>
                </motion.div>

                {/* Main Contact Panel wrapped in SpotlightCard */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.5 }}
                >
                    <SpotlightCard className="p-6 sm:p-10 md:p-14">
                        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
                            {/* Status Tag */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161922] border border-[#1c202a] mb-6">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                <span className="font-label-mono text-xs text-accent font-medium">
                                    Status: Siap Berkontribusi Segera
                                </span>
                            </div>

                            <h3 className="font-headline-md font-bold text-2xl sm:text-3xl text-white mb-4 leading-snug [text-wrap:balance]">
                                Punya Peluang Karir, Kebutuhan Analisis Sistem, atau Implementasi ERP?
                            </h3>

                            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed mb-9 max-w-xl [text-wrap:pretty]">
                                Saya menyambut baik diskusi mengenai rekrutmen posisi Business Analyst, System Analyst,
                                ERP Specialist (Odoo), maupun IT Operations, serta kolaborasi pengembangan sistem web
                                Laravel &amp; integrasi AI.
                            </p>

                            {/* Primary Actions */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full mb-7">
                                <MagneticButton
                                    fullWidth
                                    href="https://wa.me/6282198487319?text=Halo%20Naufal,%20saya%20tertarik%20untuk%20diskusi%20proyek%20/%20peluang%20kerja"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    strength={0.25}
                                >
                                    <span className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors cursor-pointer shadow-[0_0_20px_rgba(155,184,255,0.2)]">
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M17.472 14.382c-.301-.15-1.776-.876-2.052-.976-.276-.1-.476-.15-.676.15-.2.301-.776.976-.952 1.176-.176.2-.352.226-.653.075-.301-.15-1.272-.469-2.424-1.496-.897-.798-1.503-1.784-1.68-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.233-.244-.588-.493-.508-.676-.517l-.577-.01c-.2 0-.527.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.121 3.238 5.138 4.542.718.311 1.278.497 1.715.636.722.23 1.378.197 1.9.12.58-.088 1.776-.726 2.026-1.428.251-.702.251-1.304.176-1.428-.075-.125-.276-.201-.577-.351zm-5.467 7.618c-2.024 0-4.015-.544-5.753-1.574l-.412-.244-4.275 1.121 1.141-4.167-.268-.426c-1.131-1.8-1.729-3.89-1.729-6.03 0-6.195 5.04-11.236 11.238-11.236 3.003 0 5.826 1.17 7.95 3.294 2.124 2.124 3.293 4.947 3.293 7.95 0 6.196-5.04 11.236-11.238 11.236zm0-24c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.591 4.457 1.714 6.398l-1.819 6.642 6.797-1.782c1.868 1.018 3.979 1.542 6.108 1.542 7.058 0 12.8-5.742 12.8-12.8 0-3.419-1.332-6.633-3.75-9.05-2.418-2.418-5.631-3.75-9.05-3.75z" />
                                        </svg>
                                        <span>Chat via WhatsApp</span>
                                    </span>
                                </MagneticButton>

                                <MagneticButton
                                    fullWidth
                                    href={MAILTO_HREF}
                                    strength={0.2}
                                >
                                    <span className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full bg-[#161922] text-white border border-[#1c202a] hover:border-[#282d3b] hover:text-accent font-body-md font-semibold text-xs tracking-wide transition-colors cursor-pointer">
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                                        </svg>
                                        <span>Kirim Email</span>
                                    </span>
                                </MagneticButton>

                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    aria-live="polite"
                                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-on-surface-variant border border-[#1c202a] hover:border-[#282d3b] hover:text-white font-label-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} className="text-accent" aria-hidden="true" />
                                            <span className="text-accent">Email Tersalin</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} aria-hidden="true" />
                                            <span>Salin Email</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Clean Inline Contact Metadata (distinct from clickable pills) */}
                            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-label-mono text-on-surface-subtle mb-8 max-w-full">
                                <span>Purwokerto, Jawa Tengah, Indonesia</span>
                                <span aria-hidden="true" className="text-[#282d3b]">•</span>
                                <span className="tabular-nums">+62 821-9848-7319</span>
                                <span aria-hidden="true" className="text-[#282d3b]">•</span>
                                <span className="[overflow-wrap:anywhere]">{EMAIL_ADDRESS}</span>
                            </div>

                            {/* Professional Social Links Row */}
                            <div className="pt-6 border-t border-[#1c202a] flex flex-wrap items-center justify-center gap-3 w-full">
                                <a
                                    href="https://github.com/NaufalZikri19"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1c202a] bg-[#161922] text-white text-xs font-label-mono hover:text-accent hover:border-[#282d3b] transition-colors"
                                >
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                    <span>GitHub</span>
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/naufal-zikri-hilmy-4a37bb251"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1c202a] bg-[#161922] text-white text-xs font-label-mono hover:text-accent hover:border-[#282d3b] transition-colors"
                                >
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                    <span>LinkedIn</span>
                                </a>

                                <a
                                    href="https://www.instagram.com/naufallzikrii_"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1c202a] bg-[#161922] text-white text-xs font-label-mono hover:text-accent hover:border-[#282d3b] transition-colors"
                                >
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                    <span>Instagram</span>
                                </a>
                            </div>
                        </div>
                    </SpotlightCard>
                </motion.div>
            </div>
        </section>
    );
};
