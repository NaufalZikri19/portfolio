import React from 'react';
import { Link } from '@inertiajs/react';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#08090c] border-t border-[#1c202a] py-12">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
                {/* Top Row: Brand & Quick Navigation */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-[#1c202a]">
                    <div>
                        <Link
                            className="font-headline-md text-base sm:text-lg font-bold text-white hover:text-accent transition-colors flex items-center tracking-tight"
                            href="/"
                        >
                            NAUFAL ZIKRI HILMY<span className="text-accent ml-0.5">.</span>
                        </Link>
                        <span className="font-label-mono text-xs text-on-surface-subtle mt-1.5 block">
                            Information Systems Graduate • Business &amp; System Analyst • ERP &amp; IT Operations
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="flex flex-wrap gap-x-5 gap-y-0 sm:gap-x-6 sm:gap-y-2 text-xs font-label-mono text-on-surface-variant">
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#hero">Beranda</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#about">Tentang</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#experience">Pengalaman</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#projects">Proyek</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#techstack">Keahlian</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#services">Layanan</a>
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors" href="/#contact">Kontak</a>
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
                            className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors"
                        >
                            GitHub
                        </a>
                        <span className="text-border-light">•</span>
                        <a
                            href="https://www.linkedin.com/in/naufal-zikri-hilmy-4a37bb251"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors"
                        >
                            LinkedIn
                        </a>
                        <span className="text-border-light">•</span>
                        <a
                            href="https://wa.me/6282198487319"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors"
                        >
                            WhatsApp
                        </a>
                        <span className="text-border-light">•</span>
                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=naufal.zikri19@gmail.com&su=Inquiry%20Rekrutmen%20/%20Proyek%20-%20Naufal%20Zikri"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-accent transition-colors"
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
