import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link, usePage } from '@inertiajs/react';
import { useLenis } from 'lenis/react';
import { Home, User, Layers, Terminal, MessageSquare, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavItem {
    id: string;
    label: string;
}

const NAV_ITEMS: NavItem[] = [
    { id: 'about', label: 'Tentang' },
    { id: 'experience', label: 'Pengalaman' },
    { id: 'projects', label: 'Proyek' },
    { id: 'techstack', label: 'Keahlian' },
];

const MOBILE_TABS = [
    { id: 'hero', label: 'Beranda', icon: Home },
    { id: 'about', label: 'Tentang', icon: User },
    { id: 'projects', label: 'Proyek', icon: Layers },
    { id: 'techstack', label: 'Keahlian', icon: Terminal },
    { id: 'contact', label: 'Kontak', icon: MessageSquare },
];

const SECTION_LABELS: Record<string, string> = {
    hero: 'Beranda',
    about: 'Tentang',
    experience: 'Pengalaman',
    projects: 'Proyek',
    techstack: 'Keahlian',
    contact: 'Kontak',
};

/** Section IDs in DOM order for scroll-spy. */
const SECTION_IDS = ['about', 'experience', 'projects', 'techstack', 'contact'];

export const Navbar: React.FC = () => {
    const lenis = useLenis();
    const { url } = usePage();
    const shouldReduceMotion = Boolean(useReducedMotion());
    const isHomePage = url === '/' || url === '' || url.startsWith('/?');

    const [isPastHero, setIsPastHero] = useState<boolean>(false);
    const [isManualExpanded, setIsManualExpanded] = useState<boolean>(false);
    const [activeSection, setActiveSection] = useState<string>('hero');
    const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
        left: 0,
        width: 0,
        opacity: 0,
    });

    const navLinksRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
    const pillContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsPastHero(scrollY > 260);

            if (!isHomePage) return;

            const scrollTarget = scrollY + 220;
            const docHeight = document.documentElement.scrollHeight;
            const winHeight = window.innerHeight;

            if (scrollY + winHeight >= docHeight - 80) {
                setActiveSection('contact');
                return;
            }

            if (scrollY < 180) {
                setActiveSection('hero');
                return;
            }

            for (const id of SECTION_IDS) {
                const el = document.getElementById(id);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollTarget >= top && scrollTarget < top + height) {
                        setActiveSection(id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage]);

    const updateIndicator = useCallback(() => {
        const activeEl = navLinksRef.current[activeSection];
        if (activeEl && pillContainerRef.current) {
            setIndicatorStyle({
                left: activeEl.offsetLeft,
                width: activeEl.offsetWidth,
                opacity: 1,
            });
        } else {
            setIndicatorStyle(prev => ({ ...prev, opacity: 0 }));
        }
    }, [activeSection]);

    useEffect(() => {
        const id = setTimeout(updateIndicator, 32);
        return () => clearTimeout(id);
    }, [updateIndicator, isPastHero, isManualExpanded]);

    useEffect(() => {
        if (!isPastHero || !isManualExpanded) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (pillContainerRef.current && !pillContainerRef.current.contains(e.target as Node)) {
                setIsManualExpanded(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsManualExpanded(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isPastHero, isManualExpanded]);

    const scrollToSection = (sectionId: string) => {
        if (sectionId === 'hero') {
            if (lenis && !shouldReduceMotion) {
                lenis.scrollTo(0, { duration: 1.1 });
            } else {
                window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
            }
            return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
            const isMobile = window.innerWidth < 768;
            const offset = isMobile ? -16 : -80;
            if (lenis && !shouldReduceMotion) {
                lenis.scrollTo(target, { offset, duration: 1.1 });
            } else {
                const top = target.getBoundingClientRect().top + window.scrollY + offset;
                window.scrollTo({ top, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
            }
        }
    };

    const handleNavClick = (sectionId: string, e: React.MouseEvent) => {
        if (isPastHero && isManualExpanded) {
            setIsManualExpanded(false);
        }

        if (isHomePage) {
            e.preventDefault();
            scrollToSection(sectionId);
        }
    };

    const handleBrandClick = () => {
        if (isPastHero) {
            setIsManualExpanded(prev => !prev);
        } else if (lenis && !shouldReduceMotion) {
            lenis.scrollTo(0, { duration: 1.1 });
        } else {
            window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }
    };

    const isCollapsed = isPastHero && !isManualExpanded;
    const activeLabel = isHomePage ? (SECTION_LABELS[activeSection] || 'Beranda') : 'Studi Kasus';

    const brandAriaLabel = isCollapsed
        ? `Buka menu navigasi (posisi saat ini: ${activeLabel})`
        : isPastHero
          ? 'Tutup menu navigasi'
          : 'Scroll ke atas';

    return (
        <>
            {/* ── Desktop Floating Editorial Pill Navbar ── */}
            <header
                id="navbar"
                className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]"
            >
                <div
                    ref={pillContainerRef}
                    className="pointer-events-auto relative flex items-center max-w-full rounded-full bg-white/92 backdrop-blur-md border border-[#e4e2dc] shadow-[0_6px_24px_rgba(17,19,24,0.06)] p-1.5"
                >
                    {/* Brand / collapse toggle */}
                    <button
                        type="button"
                        onClick={handleBrandClick}
                        aria-label={brandAriaLabel}
                        aria-expanded={!isCollapsed}
                        aria-controls="desktop-nav-panel"
                        className="group flex items-center gap-2.5 px-3 py-1.5 rounded-full font-headline-md text-xs sm:text-sm font-bold tracking-tight text-[#111318] hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer shrink-0"
                    >
                        <BrandLogo size={22} />
                        <span>NAUFAL ZIKRI HILMY</span>
                        {isCollapsed && (
                            <>
                                <span aria-hidden="true" className="h-3.5 w-px bg-[#e4e2dc]" />
                                <span className="font-label-mono text-xs font-normal text-on-surface-subtle">
                                    {activeLabel}
                                </span>
                                <span className="inline-flex items-center font-label-mono text-xs text-accent font-medium px-2.5 py-0.5 rounded-full bg-[#eef2ff] border border-[#1e40af]/15 tracking-wide">
                                    Menu
                                </span>
                            </>
                        )}
                    </button>

                    {/* Collapsible nav + CTA */}
                    <AnimatePresence initial={false}>
                        {!isCollapsed && (
                            <motion.div
                                id="desktop-nav-panel"
                                key="nav-expanded"
                                initial={shouldReduceMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                                animate={shouldReduceMotion ? { opacity: 1 } : { width: 'auto', opacity: 1 }}
                                exit={shouldReduceMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                                transition={shouldReduceMotion ? { duration: 0.15 } : { duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
                                style={{ overflow: 'hidden' }}
                                className="flex items-center gap-2.5 lg:gap-3.5 pr-1 min-w-0"
                            >
                                <nav
                                    id="desktop-nav"
                                    aria-label="Navigasi utama"
                                    className="flex items-center relative p-0.5 rounded-full bg-[#f3f2ee] border border-[#e4e2dc]"
                                >
                                    {/* Sliding active pill background */}
                                    <motion.div
                                        className="absolute h-[calc(100%-6px)] top-[3px] rounded-full bg-white border border-[#e4e2dc] shadow-[0_1px_3px_rgba(17,19,24,0.06)] pointer-events-none"
                                        animate={{
                                            left: indicatorStyle.left,
                                            width: indicatorStyle.width,
                                            opacity: indicatorStyle.opacity,
                                        }}
                                        transition={
                                            shouldReduceMotion
                                                ? { duration: 0.12 }
                                                : { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 }
                                        }
                                    />

                                    {NAV_ITEMS.map(item => {
                                        const isActive = isHomePage && activeSection === item.id;
                                        const linkClasses = `relative z-10 px-3 lg:px-3.5 py-1.5 rounded-full text-xs font-label-mono transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap ${
                                            isActive
                                                ? 'text-[#111318] font-semibold'
                                                : 'text-on-surface-subtle hover:text-[#111318]'
                                        }`;

                                        if (!isHomePage) {
                                            return (
                                                <Link
                                                    key={item.id}
                                                    href={`/#${item.id}`}
                                                    className={linkClasses}
                                                >
                                                    {item.label}
                                                </Link>
                                            );
                                        }

                                        return (
                                            <a
                                                key={item.id}
                                                ref={el => { navLinksRef.current[item.id] = el; }}
                                                href={`#${item.id}`}
                                                onClick={e => handleNavClick(item.id, e)}
                                                aria-current={isActive ? 'page' : undefined}
                                                className={linkClasses}
                                            >
                                                {item.label}
                                            </a>
                                        );
                                    })}
                                </nav>

                                {/* Contact CTA */}
                                {isHomePage ? (
                                    <a
                                        href="#contact"
                                        onClick={e => handleNavClick('contact', e)}
                                        className="min-h-[40px] inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer shrink-0"
                                    >
                                        Hubungi Saya
                                    </a>
                                ) : (
                                    <Link
                                        href="/#contact"
                                        className="min-h-[40px] inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#111318] text-white font-body-md font-semibold text-xs tracking-wide hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
                                    >
                                        Hubungi Saya
                                    </Link>
                                )}

                                {/* Close button */}
                                {isPastHero && isManualExpanded && (
                                    <button
                                        type="button"
                                        onClick={() => setIsManualExpanded(false)}
                                        aria-label="Tutup menu navigasi"
                                        className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-subtle hover:text-[#111318] hover:bg-[#f3f2ee] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            {/* ── Mobile Bottom Tab Bar ── */}
            <nav
                id="mobile-tab-bar"
                aria-label="Navigasi bawah mobile"
                className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#fafaf8]/95 backdrop-blur-md border-t border-[#e4e2dc] px-2 pt-1.5 pb-[calc(0.4rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_20px_rgba(17,19,24,0.06)]"
            >
                <div className="grid grid-cols-5 items-center justify-around max-w-md mx-auto">
                    {MOBILE_TABS.map(tab => {
                        const Icon = tab.icon;
                        const isActive =
                            isHomePage &&
                            (activeSection === tab.id ||
                                (tab.id === 'about' && activeSection === 'experience'));

                        const tabClasses = `flex min-h-[44px] flex-col items-center justify-center py-1 px-1 rounded-xl transition-all duration-150 active:scale-95 active:bg-black/[0.04] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive ? 'text-accent font-semibold' : 'text-on-surface-subtle hover:text-[#111318]'
                        }`;

                        const inner = (
                            <>
                                <div className="relative flex flex-col items-center">
                                    <Icon size={19} className="mb-0.5" />
                                    {isActive && (
                                        <span className="absolute -top-1 -right-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
                                    )}
                                </div>
                                <span className="text-[10px] font-label-mono leading-tight tracking-tight">
                                    {tab.label}
                                </span>
                            </>
                        );

                        if (!isHomePage) {
                            return (
                                <Link key={tab.id} href={`/#${tab.id}`} className={tabClasses}>
                                    {inner}
                                </Link>
                            );
                        }

                        return (
                            <a
                                key={tab.id}
                                href={`#${tab.id}`}
                                onClick={e => handleNavClick(tab.id, e)}
                                aria-current={isActive ? 'page' : undefined}
                                className={tabClasses}
                            >
                                {inner}
                            </a>
                        );
                    })}
                </div>
            </nav>
        </>
    );
};
