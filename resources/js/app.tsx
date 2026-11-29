import './bootstrap';
import '../css/app.css';
import 'lenis/dist/lenis.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const defaultTitle = 'Naufal Zikri Hilmy — Portofolio Spesialis Sistem Informasi & Web Developer';

createInertiaApp({
    title: (title) => (title ? title : defaultTitle),
    resolve: (name) => {
        const pages = import.meta.glob<any>('./Pages/**/*.tsx', { eager: true });
        return pages[`./Pages/${name}.tsx`];
    },
    setup({ el, App, props }) {
        if (el) {
            const root = createRoot(el);
            root.render(<App {...props} />);
        }
    },
    progress: {
        color: '#9bb8ff',
        showSpinner: true,
    },
});
