document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const hero = document.querySelector('.hero');
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    const mobile = window.matchMedia('(max-width: 980px)');
    header.classList.add('has-menu');

    const syncHeader = () => {
        if (!header || !hero) return;
        const pastHero = window.scrollY > hero.offsetHeight - 80;
        header.classList.toggle('is-solid', pastHero || header.classList.contains('is-open'));
    };

    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();

    const closeMenu = () => {
        if (!header || !toggle) return;
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
        document.body.classList.remove('nav-lock');
        syncHeader();
    };

    if (toggle && nav && header) {
        toggle.addEventListener('click', () => {
            const open = !header.classList.contains('is-open');
            header.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
            document.body.classList.toggle('nav-lock', open);
            syncHeader();
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    mobile.addEventListener('change', closeMenu);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-open')) {
            closeMenu();
            toggle.focus();
        }
    });

    const form = document.getElementById('contact-form');
    const whatsapp = document.getElementById('contact-whatsapp');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const fields = new FormData(form);
        const message = [
            'Olá! Gostaria de conversar com a Vobel sobre um projeto.',
            '',
            `Nome ou empresa: ${fields.get('name').trim()}`,
            `E-mail: ${fields.get('email').trim()}`,
            `Telefone: ${fields.get('phone').trim()}`,
            '',
            fields.get('message').trim(),
        ].join('\n');
        const url = new URL(whatsapp.href);
        url.searchParams.set('text', message);
        window.location.assign(url.href);
    });
    form.hidden = false;
});
