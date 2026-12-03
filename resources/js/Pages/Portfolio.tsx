import React from 'react';
import { Head } from '@inertiajs/react';
import { AppLayout } from '@/Layouts/AppLayout';
import { Hero } from './Portfolio/Sections/Hero';
import { About } from './Portfolio/Sections/About';
import { Experience } from './Portfolio/Sections/Experience';
import { Projects } from './Portfolio/Sections/Projects';
import { TechStack } from './Portfolio/Sections/TechStack';
import { Services } from './Portfolio/Sections/Services';
import { Process } from './Portfolio/Sections/Process';
import { Contact } from './Portfolio/Sections/Contact';
import { PortfolioPageProps } from '@/types';

export default function Portfolio({ projects }: PortfolioPageProps) {
    return (
        <AppLayout>
            <Head>
                <title>Naufal Zikri Hilmy — Business &amp; System Analyst • ERP &amp; IT Operations</title>
                <meta
                    name="description"
                    content="Portofolio resmi Naufal Zikri Hilmy. Lulusan S1 Sistem Informasi Universitas Telkom Purwokerto (IPK 3,82 / 4,00) — Business & System Analyst, Odoo ERP, IT Operations, dan BNSP Certified Web Developer."
                />
            </Head>

            <Hero />
            <About />
            <Experience />
            <Projects projects={projects} />
            <TechStack />
            <Services />
            <Process />
            <Contact />
        </AppLayout>
    );
}
