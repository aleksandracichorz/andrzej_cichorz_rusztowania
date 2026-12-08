// FAQ: klik w pytanie otwiera lub zamyka odpowiedz
document.querySelectorAll('.faq-question').forEach(przycisk => {
    przycisk.addEventListener('click', () => {
        const karta = przycisk.parentElement;                    
        const otwarta = karta.classList.toggle('open');        
        przycisk.setAttribute('aria-expanded', otwarta);       
    });
});

// Sticky pasek
const pasek = document.querySelector('.sticky-bar');
const hero = document.querySelector('.hero');

const obserwator = new IntersectionObserver(([wpis]) => {
    pasek.classList.toggle('visible', !wpis.isIntersecting);
});

obserwator.observe(hero);

// Menu boczne
const menu = document.querySelector('.menu');
const overlay = document.querySelector('.menu-overlay');

function przelaczMenu(otwarte) {
    menu.classList.toggle('open', otwarte);
    overlay.classList.toggle('open', otwarte);
    document.body.classList.toggle('menu-open', otwarte);
    menu.setAttribute('aria-hidden', !otwarte);
}

document.querySelector('.menu-btn').addEventListener('click', () => przelaczMenu(true));
document.querySelector('.menu-close').addEventListener('click', () => przelaczMenu(false));
overlay.addEventListener('click', () => przelaczMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => przelaczMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') przelaczMenu(false); });

const elementy = document.querySelectorAll(
    '.services > .overline-mobile, .services > .h1-mobile, .services-cards .card, .services > .button-main, ' +
    '.pricing-title, .price-box-wrapper, .transport, .pricing .button-main, ' +
    '.projects-title, .project-card, .how-title, .step, .faq-title, .faq-item, ' +
    '.about > *, .contact-title, .button-dark, .contact-row, .footer-brand, .footer-list'
);

elementy.forEach(el => {
    el.classList.add('reveal');
    const index = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--delay', `${Math.min(index, 4) * 0.1}s`);
});

const pokazywacz = new IntersectionObserver((wpisy) => {
    wpisy.forEach(wpis => {
        if (wpis.isIntersecting) {
            wpis.target.classList.add('visible');
            pokazywacz.unobserve(wpis.target); 
        }
    });
}, { threshold: 0.15 });

elementy.forEach(el => pokazywacz.observe(el));

menu.querySelectorAll('.menu-close, .menu-list li').forEach((el, i) => {
    el.style.setProperty('--i', i);
});