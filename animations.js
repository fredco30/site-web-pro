/* ============================================================
   GéoClic Collectivités — Animations & micro-interactions
   ============================================================ */

(function () {
    'use strict';

    // 1. Scroll reveal via IntersectionObserver
    function initScrollReveal() {
        const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger');
        if (!targets.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
    }

    // 2. Auto-tag des éléments à révéler (pas besoin d'ajouter la classe à la main)
    function autoTagReveal() {
        const selectors = [
            '.section-title',
            '.pillar-card',
            '.advantage-item',
            '.pricing-card',
            '.innovation-card',
            '.cost-card',
            '.feature',
            // Pages intérieures (piliers, tarifs-ia, demo-ia, video, contact)
            '.grid > .card',
            '.module-card',
            '.price-card',
            '.feature-card',
            '.solution-card',
            '.tutorial-card',
            '.next-step-card',
            '.step',
            '.faq-item',
            '.contact-card',
            '.feature-block',
        ];
        selectors.forEach((sel) => {
            document.querySelectorAll(sel).forEach((el) => {
                if (!el.classList.contains('reveal')) el.classList.add('reveal');
            });
        });

        // Stagger sur les grilles
        document.querySelectorAll('.pillars-grid, .advantages-grid, .pricing-cards, .innovations-grid, .grid, .pricing-grid, .questions-grid, .steps, .next-steps-grid, .faq-grid, .templates-grid, .pwa-grid, .savings-grid').forEach((grid) => {
            grid.classList.add('stagger');
            // Retire le reveal individuel pour éviter le double effet
            grid.querySelectorAll('.reveal').forEach((el) => el.classList.remove('reveal'));
        });
    }

    // 3. Nav blur au scroll
    function initNavScroll() {
        const nav = document.querySelector('nav');
        if (!nav) return;
        const onScroll = () => {
            if (window.scrollY > 30) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 4. Compteurs animés sur la barre de stats
    function initCounters() {
        const items = document.querySelectorAll('.stat-number');
        if (!items.length) return;

        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        const animate = (el) => {
            const raw = el.textContent.trim();
            // Détection format : "8", "0 €", "-80%", "100%"
            const match = raw.match(/(-?)(\d+)([^\d]*)/);
            if (!match) return;
            const sign = match[1];
            const target = parseInt(match[2], 10);
            const suffix = match[3] || '';
            const duration = 1400;
            const start = performance.now();

            const tick = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = easeOutQuart(progress);
                const value = Math.round(target * eased);
                el.textContent = sign + value + suffix;
                if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        items.forEach((el) => observer.observe(el));
    }

    // 5. Tilt 3D léger sur les cartes (innovation + pricing)
    function initTiltCards() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const cards = document.querySelectorAll('.innovation-card, .pillar-card');
        cards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const rotX = ((y - cy) / cy) * -4;
                const rotY = ((x - cx) / cx) * 4;
                card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // 6. Smooth scroll pour les ancres internes (fallback si CSS scroll-behavior absent)
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', (e) => {
                const id = link.getAttribute('href');
                if (id.length <= 1) return;
                const target = document.querySelector(id);
                if (target) {
                    e.preventDefault();
                    const offset = 80;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    }

    // 7. Menu mobile (burger) — pages intérieures uniquement
    function initMobileNav() {
        // L'accueil (home-modern) a son propre burger via modern-home.js
        if (document.body.classList.contains('home-modern')) return;
        // N'activer que si site.css (qui stylise le menu déroulant) est chargé
        if (!document.querySelector('link[href*="site.css"]')) return;

        const navLinks = document.querySelector('.nav-links');
        if (!navLinks || document.querySelector('.nav-toggle')) return;

        const host = navLinks.parentElement;
        if (!host) return;
        host.classList.add('gc-mnav-host');
        if (!navLinks.id) navLinks.id = 'gc-primary-nav';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-toggle';
        btn.setAttribute('aria-label', 'Ouvrir le menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', navLinks.id);
        btn.innerHTML = '<span class="nav-toggle-icon" aria-hidden="true">☰</span>';
        host.insertBefore(btn, navLinks);

        const icon = btn.querySelector('.nav-toggle-icon');
        const setOpen = (open) => {
            navLinks.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
            if (icon) icon.textContent = open ? '✕' : '☰';
        };

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!navLinks.classList.contains('is-open'));
        });
        navLinks.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => setOpen(false));
        });
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('is-open') &&
                !navLinks.contains(e.target) && !btn.contains(e.target)) {
                setOpen(false);
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 860 && navLinks.classList.contains('is-open')) {
                setOpen(false);
            }
        });
    }

    // Init au chargement
    function init() {
        autoTagReveal();
        initScrollReveal();
        initNavScroll();
        initCounters();
        initTiltCards();
        initSmoothScroll();
        initMobileNav();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
