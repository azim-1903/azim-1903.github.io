(function () {
    const root = document.documentElement;
    const header = document.querySelector('.site-header');
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menu-toggle');

    // Theme toggle (initial theme is set inline in <head>)
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    // Mobile menu
    const setMenu = (open) => {
        nav.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

    // Header border on scroll
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Reveal elements on scroll
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el, i) => {
            el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
            io.observe(el);
        });
    } else {
        reveals.forEach((el) => el.classList.add('visible'));
    }

    // Highlight the nav link for the section in view
    const links = [...nav.querySelectorAll('a')];
    const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => s && spy.observe(s));

    // Current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
})();
