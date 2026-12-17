import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link, usePage } from '@inertiajs/react';
import { useLenis } from 'lenis/react';
import { Home, User, Layers, Terminal, MessageSquare, X } from 'lucide-react';

interface NavItem {
    id: string;
    label: string;
}

const NAV_ITEMS: NavItem[] = [
    { id: 'about', label: 'Tentang' },
    { id: 'experience', label: 'Pengalaman' },
    { id: 'projects', label: 'Proyek' },
    { id: 'techstack', label: 'Keahlian' },
    { id: 'services', label: 'Layanan' },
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
    services: 'Layanan',
    contact: 'Kontak',
};

/** Section IDs in DOM order for scroll-spy. */
const SECTION_IDS = ['about', 'experience', 'projects', 'techstack', 'services', 'contact'];

export const Navbar: React.FC = () => {
    const lenis = useLenis();
    const { url } = usePage();
    const shouldReduceMotion = Boolean(useReducedMotion());
    // Treat home page as "/" or root with no pathname (edge case with Inertia hash routes)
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

    // ─── Scroll listener: collapse state + scroll-spy ───────────────────────
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            // Collapse past hero
            setIsPastHero(scrollY > 260);

            if (!isHomePage) return;

            const scrollTarget = scrollY + 220;
            const docHeight = document.documentElement.scrollHeight;
            const winHeight = window.innerHeight;

            // Bottom of page → contact
            if (scrollY + winHeight >= docHeight - 80) {
                setActiveSection('contact');
                return;
            }

            // Top of page → hero
            if (scrollY < 180) {
                setActiveSection('hero');
                return;
            }

            // Find which section we're in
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
        handleScroll(); // run on mount
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage]);

    // ─── Desktop active-pill indicator position ──────────────────────────────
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

    // ─── Close expanded navbar on outside click or Escape key ────────────────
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

    // ─── Smooth-scroll helper (Lenis integration with reduced-motion check) ──
    const scrollToSection = (sectionId: string) => {
        if (sectionId === 'hero') {
            if (lenis && !shouldReduceMotion) {
                lenis.scrollTo(0, { duration: 1.2 });
            } else {
                window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
            }
            return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
            const isMobile = window.innerWidth < 768;
            const offset = isMobile ? -16 : -76;
            if (lenis && !shouldReduceMotion) {
                lenis.scrollTo(target, { offset, duration: 1.2 });
            } else {
                const top = target.getBoundingClientRect().top + window.scrollY + offset;
                window.scrollTo({ top, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
            }
        }
    };

    // ─── Nav link click ──────────────────────────────────────────────────────
    const handleNavClick = (sectionId: string, e: React.MouseEvent) => {
        if (isPastHero && isManualExpanded) {
            setIsManualExpanded(false);
        }

        if (isHomePage) {
            e.preventDefault();
            scrollToSection(sectionId);
        }
    };

    // ─── Brand button ────────────────────────────────────────────────────────
    const handleBrandClick = () => {
        if (isPastHero) {
            setIsManualExpanded(prev => !prev);
        } else if (lenis && !shouldReduceMotion) {
            lenis.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }
    };

    const isCollapsed = isPastHero && !isManualExpanded;
    const activeLabel = isHomePage ? (SECTION_LABELS[activeSection] || 'Beranda') : 'Studi Kasus';

    return (
        <>
            {/* ── Desktop Floating Pill Navbar ── */}
            <header
                id="navbar"
                className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            >
                <div
                    ref={pillContainerRef}
                    className="pointer-events-auto relative flex items-center rounded-full bg-[#0f1117]/90 backdrop-blur-md border border-[#1c202a] shadow-[0_8px_30px_rgba(0,0,0,0.5)] p-1.5"
                >
                    {/* Brand / collapse toggle */}
                    <button
                        type="button"
                        onClick={handleBrandClick}
                        aria-label={isCollapsed ? `Buka menu navigasi (posisi saat ini: ${activeLabel})` : 'Scroll ke atas'}
                        aria-expanded={isCollapsed ? false : true}
                        className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full font-headline-md text-xs sm:text-sm font-bold tracking-tight text-white hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
                    >
                        <span>NAUFAL ZIKRI HILMY</span>
                        <span className="text-accent ml-0.5">.</span>
                        {isCollapsed && (
                            <>
                                <span className="font-label-mono text-xs font-normal text-on-surface-subtle">
                                    • {activeLabel}
                                </span>
                                <span className="inline-flex items-center font-label-mono text-xs text-accent font-medium px-2.5 py-0.5 rounded-full bg-[#161922] border border-accent/30 tracking-wide">
                                    Menu
                                </span>
                            </>
                        )}
                    </button>

                    {/* Collapsible nav + CTA */}
                    <AnimatePresence initial={false}>
                        {!isCollapsed && (
                            <motion.div
                                key="nav-expanded"
                                initial={shouldReduceMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                                animate={shouldReduceMotion ? { opacity: 1 } : { width: 'auto', opacity: 1 }}
                                exit={shouldReduceMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                                transition={shouldReduceMotion ? { duration: 0.15 } : { duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
                                style={{ overflow: 'hidden' }}
                                className="flex items-center gap-3 sm:gap-4 pr-1"
                            >
                                <nav
                                    id="desktop-nav"
                                    aria-label="Navigasi utama"
                                    className="flex items-center relative p-0.5 rounded-full bg-[#161922]/70 border border-[#1c202a]"
                                >
                                    {/* Sliding active pill background */}
                                    <motion.div
                                        className="absolute h-[calc(100%-6px)] top-[3px] rounded-full bg-[#1e222e] border border-[#282d3b] pointer-events-none"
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
                                        const linkClasses = `relative z-10 px-3.5 py-1.5 rounded-full text-xs font-label-mono transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                            isActive
                                                ? 'text-accent font-semibold'
                                                : 'text-on-surface-variant hover:text-white'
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
                                        className="min-h-[36px] inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
                                    >
                                        Hubungi Saya
                                    </a>
                                ) : (
                                    <Link
                                        href="/#contact"
                                        className="min-h-[36px] inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-accent text-on-accent font-body-md font-semibold text-xs tracking-wide hover:bg-accent-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
                                    >
                                        Hubungi Saya
                                    </Link>
                                )}

                                {/* Close button — shown when manually expanded past hero */}
                                {isPastHero && isManualExpanded && (
                                    <button
                                        type="button"
                                        onClick={() => setIsManualExpanded(false)}
                                        aria-label="Tutup menu navigasi"
                                        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-subtle hover:text-white hover:bg-[#161922] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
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
                className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#08090c]/90 backdrop-blur-md border-t border-[#1c202a] px-2 pt-1.5 pb-[calc(0.4rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_24px_rgba(0,0,0,0.5)]"
            >
                <div className="grid grid-cols-5 items-center justify-around max-w-md mx-auto">
                    {MOBILE_TABS.map(tab => {
                        const Icon = tab.icon;
                        const isActive =
                            isHomePage &&
                            (activeSection === tab.id ||
                                (tab.id === 'about' && activeSection === 'experience') ||
                                (tab.id === 'techstack' && activeSection === 'services'));

                        const tabClasses = `flex min-h-[44px] flex-col items-center justify-center py-1 px-1 rounded-xl transition-all duration-150 active:scale-95 active:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                            isActive ? 'text-accent font-semibold' : 'text-on-surface-subtle hover:text-white'
                        }`;

                        const inner = (
                            <>
                                <div className="relative flex flex-col items-center">
                                    <Icon size={19} className="mb-0.5" />
                                    {isActive && (
                                        <span className="absolute -top-1 -right-1.5 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(155,184,255,0.9)]" />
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
