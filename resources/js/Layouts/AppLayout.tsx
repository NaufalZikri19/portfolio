import React, { ReactNode } from 'react';
import { Navbar } from '../Components/Navbar';
import { Footer } from '../Components/Footer';
import { SmoothScroll } from '../Components/SmoothScroll';

interface AppLayoutProps {
    children: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    return (
        <SmoothScroll>
            <div className="bg-[#fafaf8] text-[#111318] font-body-md overflow-x-clip antialiased pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0 min-h-screen flex flex-col justify-between selection:bg-[#1e40af] selection:text-white">
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1e40af] focus:text-white focus:text-xs focus:font-semibold focus:shadow-md"
                >
                    Lewati ke konten utama
                </a>
                <Navbar />
                <main id="main-content" className="flex-grow">
                    {children}
                </main>
                <Footer />
            </div>
        </SmoothScroll>
    );
};
