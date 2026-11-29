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
            <div className="bg-[#08090c] text-[#f8fafc] font-body-md overflow-x-hidden antialiased pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0 min-h-screen flex flex-col justify-between selection:bg-[#9bb8ff] selection:text-[#080d18]">
                <Navbar />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
            </div>
        </SmoothScroll>
    );
};
