import React from 'react';
import { Link } from '@inertiajs/react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#f3f2ee] border-t border-[#e4e2dc] py-10 sm:py-12">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
                {/* Top Row: Brand & Quick Navigation */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#e4e2dc]">
                    <div>
                        <Link
                            className="font-headline-md text-base sm:text-lg font-bold text-[#111318] hover:text-accent transition-colors inline-flex items-center gap-2.5 tracking-tight min-h-[44px] lg:min-h-0"
                            href="/"
                        >
                            <BrandLogo size={24} />
                            <span>NAUFAL ZIKRI HILMY</span>
                        </Link>
                        <span className="font-label-mono text-xs text-on-surface-subtle mt-1.5 block leading-relaxed">
                            Information Systems Graduate • Business &amp; System Analyst • ERP &amp; IT Operations
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="flex flex-wrap gap-x-5 gap-y-0 sm:gap-x-6 sm:gap-y-2 text-xs font-label-mono text-on-surface-variant">
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#hero">Beranda</Link>
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#about">Tentang</Link>
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#experience">Pengalaman</Link>
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#projects">Proyek</Link>
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#techstack">Keahlian</Link>
                        <Link className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors" href="/#contact">Kontak</Link>
                    </div>
                </div>

                {/* Bottom Row: Location, Socials & Copyright */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-label-mono text-on-surface-subtle">
                    <div>Purwokerto, Jawa Tengah, Indonesia</div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0 sm:gap-4">
                        <a
                            href="https://github.com/NaufalZikri19"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
                        >
                            GitHub
                        </a>
                        <span aria-hidden="true" className="text-[#cbc7be]">•</span>
                        <a
                            href="https://www.linkedin.com/in/naufal-zikri-hilmy-4a37bb251"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
                        >
                            LinkedIn
                        </a>
                        <span aria-hidden="true" className="text-[#cbc7be]">•</span>
                        <a
                            href="https://wa.me/6282198487319"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
                        >
                            WhatsApp
                        </a>
                        <span aria-hidden="true" className="text-[#cbc7be]">•</span>
                        <a
                            href="mailto:naufal.zikri19@gmail.com?subject=Inquiry%20Rekrutmen%20%2F%20Proyek%20-%20Naufal%20Zikri"
                            className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
                        >
                            Email
                        </a>
                    </div>

                    <div>
                        &copy; {currentYear} Naufal Zikri Hilmy. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};
