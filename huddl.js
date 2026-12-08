/* Projektseite Huddl: Lesefortschritt, Einblenden und Screenshot-Galerie */
document.documentElement.classList.add('js');

const $ = selector => document.querySelector(selector);

const SCREENSHOTS = [
    { src: 'assets/huddl-start.webp', alt: 'Startseite von Huddl' },
    { src: 'assets/huddl-kalender.webp', alt: 'Kalender in Huddl' },
    { src: 'assets/huddl-chat.webp', alt: 'Familien-Chat in Huddl' },
    { src: 'assets/huddl-einkauf.webp', alt: 'Einkaufsliste in Huddl' }
];

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.doc section, .doc-head').forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

function update() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    $('#progress').style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
    $('#orb-warm').style.transform = `translateY(${window.scrollY * 0.12}px)`;
    $('#orb-cool').style.transform = `translateY(${-window.scrollY * 0.08}px)`;
    window.requestAnimationFrame(update);
}
update();

const lightbox = $('#lightbox');
const lightboxImage = $('#lightbox-img');
let current = 0;

function show(index) {
    current = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
    lightboxImage.src = SCREENSHOTS[current].src;
    lightboxImage.alt = SCREENSHOTS[current].alt;
}

document.querySelectorAll('[data-gallery]').forEach(button => {
    button.addEventListener('click', () => {
        show(Number(button.dataset.gallery));
        lightbox.hidden = false;
    });
});
lightbox.addEventListener('click', event => {
    if (event.target === lightbox || event.target.closest('.lightbox-close')) lightbox.hidden = true;
    const step = event.target.closest('[data-step]');
    if (step) show(current + Number(step.dataset.step));
});
window.addEventListener('keydown', event => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') lightbox.hidden = true;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
});
