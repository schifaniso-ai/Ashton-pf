document.addEventListener('DOMContentLoaded', () => {

    /* ---------- image fallback ---------- */
    document.querySelectorAll('.fallback-art img').forEach(img => {
        img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    });

    /* ---------- sticky nav shrink ---------- */
    const nav = document.getElementById('site-nav');
    const backToTop = document.getElementById('back-to-top');
    const onScroll = () => {
        const scrolled = window.scrollY > 40;
        nav.classList.toggle('scrolled', scrolled);
        backToTop.classList.toggle('show', window.scrollY > 500);
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- mobile nav toggle ---------- */
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', open);
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    /* ---------- active nav link on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('#nav-links a');
    if ('IntersectionObserver' in window && sections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navAnchors.forEach(a => a.classList.toggle(
                        'active', a.getAttribute('href') === `#${entry.target.id}`
                    ));
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => spy.observe(s));
    }

    /* ---------- scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const reveal = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => reveal.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    /* ---------- video modal ---------- */
    const videoModal = document.getElementById('video-modal');
    const videoSlot = document.getElementById('modal-video-slot');

    function openVideo(id) {
        videoSlot.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" title="Swiss King video" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        openModal(videoModal);
    }

    document.getElementById('play-latest').addEventListener('click', () => openVideo('rhRN8gXjxII'));

    document.querySelectorAll('.track-card').forEach(card => {
        const id = card.dataset.video;
        card.querySelector('.play-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            openVideo(id);
        });
    });

    /* ---------- gallery lightbox ---------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxArt = document.getElementById('lightbox-art');
    const lightboxCaption = document.getElementById('lightbox-caption');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const hue = item.dataset.hue;
            const caption = item.dataset.caption;
            const iconMarkup = item.querySelector('svg').outerHTML;
            lightboxArt.style.background = `linear-gradient(150deg, hsl(${hue} 55% 24%), #0b0908)`;
            lightboxArt.innerHTML = iconMarkup;
            lightboxCaption.textContent = caption;
            openModal(lightbox);
        });
    });

    /* ---------- modal plumbing ---------- */
    function openModal(modal) {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    function closeModal(modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (modal === videoModal) videoSlot.innerHTML = '';
    }
    document.querySelectorAll('[data-close]').forEach(el => {
        el.addEventListener('click', () => closeModal(el.closest('.modal')));
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.open').forEach(closeModal);
        }
    });

    /* ---------- contact form ---------- */
    const form = document.getElementById('contact-form');
    const note = document.getElementById('form-note');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cf-name').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const message = document.getElementById('cf-message').value.trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailOk || !message) {
            note.textContent = 'Please fill in your name, a valid email and a message.';
            note.className = 'form-note error';
            return;
        }

        const subject = encodeURIComponent(`Booking / message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:swisskingmusic@gmail.com?subject=${subject}&body=${body}`;

        note.textContent = 'Opening your email app to send this — or reach me directly at swisskingmusic@gmail.com.';
        note.className = 'form-note success';
        form.reset();
    });

});
