/**
 * App.js: SPA router and navigation controller for the documentation site.
 * Manages page transitions, sidebar navigation, legacy hash redirects, and mobile menu.
 */

const PAGES = {
    'overview':     { title: 'Overview',           render: renderOverviewPage,    init: null },
    'demo':         { title: 'Interactive Demo',   render: renderDemoPage,        init: initDemoPage },
    'how-it-works': { title: 'How It Works',       render: renderHowItWorksPage,  init: null },
    'tech-stack':   { title: 'Tech Stack & Setup', render: renderTechStackPage,   init: null },
};

const LEGACY_HASH_MAP = {
    'comparison':   'overview',
    'architecture': 'how-it-works',
    'scraping':     'how-it-works',
    'ai-pipeline':  'how-it-works',
};

let _currentPage = 'overview';

function resolvePageHash(rawHash) {
    const clean = (rawHash || '').replace('#', '');
    if (PAGES[clean]) return clean;
    if (LEGACY_HASH_MAP[clean]) return LEGACY_HASH_MAP[clean];
    return null;
}

document.addEventListener('DOMContentLoaded', () => {
    const initial = resolvePageHash(window.location.hash);
    if (initial) {
        _currentPage = initial;
    }

    navigateTo(_currentPage, false);

    // Sidebar nav & brand links
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page && PAGES[page]) {
                navigateTo(page, true);
                closeMobileMenu();
            }
        });
    });

    // In-content [data-page] links
    document.getElementById('docs-content-inner')?.addEventListener('click', (e) => {
        const target = e.target.closest('a[data-page]');
        if (!target) return;
        const page = target.dataset.page;
        if (page && PAGES[page]) {
            e.preventDefault();
            navigateTo(page, true);
        }
    });

    // Mobile menu
    const menuBtn = document.getElementById('mobile-menu-btn');
    const overlay = document.getElementById('mobile-overlay');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            document.querySelector('.docs-sidebar')?.classList.toggle('open');
            overlay?.classList.toggle('show');
        });
    }
    if (overlay) {
        overlay.addEventListener('click', closeMobileMenu);
    }

    // Browser back/forward
    window.addEventListener('hashchange', () => {
        const resolved = resolvePageHash(window.location.hash);
        if (resolved && resolved !== _currentPage) {
            navigateTo(resolved, false);
        }
    });
});

function navigateTo(pageId, pushHash) {
    const page = PAGES[pageId];
    if (!page) return;

    _currentPage = pageId;

    if (pushHash) {
        window.location.hash = pageId;
    }

    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.nav-link[data-page="${pageId}"]`)?.classList.add('active');

    const contentInner = document.getElementById('docs-content-inner');
    if (!contentInner) return;

    contentInner.classList.add('fade-out');

    setTimeout(() => {
        contentInner.innerHTML = page.render();
        document.title = `${page.title} | Worka Documentation`;

        contentInner.scrollTop = 0;
        window.scrollTo(0, 0);
        contentInner.classList.remove('fade-out');

        if (page.init) {
            page.init();
        }

        if (window.lucide) {
            lucide.createIcons();
        }
    }, 200);
}

function closeMobileMenu() {
    document.querySelector('.docs-sidebar')?.classList.remove('open');
    document.getElementById('mobile-overlay')?.classList.remove('show');
}
