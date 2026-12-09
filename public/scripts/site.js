document.addEventListener('DOMContentLoaded', () => {
    /* ---------- menu mobile ---------- */
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.navbar-menu');

    if (hamburger && menu) {
        const setOpen = (open) => {
            hamburger.classList.toggle('active', open);
            menu.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
            hamburger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
            document.body.style.overflow = open ? 'hidden' : '';
        };

        hamburger.addEventListener('click', () => setOpen(!menu.classList.contains('active')));
        menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
        window.matchMedia('(min-width: 769px)').addEventListener('change', () => setOpen(false));
    }

    /* ---------- reveal ao rolar ---------- */
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('active'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    targets.forEach((el) => observer.observe(el));
});
