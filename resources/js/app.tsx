import './bootstrap';
import '../css/app.css';
import 'lenis/dist/lenis.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const defaultTitle = 'Naufal Zikri Hilmy — Business & System Analyst • ERP & IT Operations';

if (typeof window !== 'undefined') {
    if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
}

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
        color: '#1e40af',
        showSpinner: true,
    },
});
