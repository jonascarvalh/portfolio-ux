document.addEventListener('DOMContentLoaded', () => {
    /* ---------- progresso de leitura ---------- */
    const bar = document.querySelector('.progress');
    const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        if (bar) bar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    /* ---------- sub-navegação: seção atual ---------- */
    const links = [...document.querySelectorAll('.subnav a')];
    const sections = links
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const setActive = (id) => {
        links.forEach((a) => {
            const on = a.getAttribute('href') === `#${id}`;
            a.classList.toggle('active', on);
            if (on) {
                a.setAttribute('aria-current', 'true');
                const box = a.parentElement;
                box.scrollTo({ left: a.offsetLeft - box.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
            } else {
                a.removeAttribute('aria-current');
            }
        });
    };

    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) setActive(e.target.id);
            });
        }, { rootMargin: '-35% 0px -60% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    /* ---------- lightbox das telas ---------- */
    const dialog = document.getElementById('lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const shots = [...document.querySelectorAll('.screen .phone button')];
    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    let index = 0;

    const show = (i) => {
        index = (i + shots.length) % shots.length;
        const b = shots[index];
        img.src = b.querySelector('img').currentSrc || b.querySelector('img').src;
        img.alt = b.querySelector('img').alt;
        caption.textContent = b.dataset.caption;
    };

    shots.forEach((b, i) => b.addEventListener('click', () => {
        show(i);
        dialog.showModal();
    }));

    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.prev').addEventListener('click', () => show(index - 1));
    dialog.querySelector('.next').addEventListener('click', () => show(index + 1));
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') show(index - 1);
        if (e.key === 'ArrowRight') show(index + 1);
    });
});
