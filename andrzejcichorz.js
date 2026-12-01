// FAQ: klik w pytanie otwiera lub zamyka odpowiedz
document.querySelectorAll('.faq-question').forEach(przycisk => {
    przycisk.addEventListener('click', () => {
        const karta = przycisk.parentElement;                    // .faq-item
        const otwarta = karta.classList.toggle('open');          // toggle dodaje/usuwa klase i zwraca true, gdy dodal
        przycisk.setAttribute('aria-expanded', otwarta);         // informacja dla czytnikow ekranu
    });
});

// Sticky pasek: pokazuje sie, gdy hero zniknie z ekranu
const pasek = document.querySelector('.sticky-bar');
const hero = document.querySelector('.hero');

const obserwator = new IntersectionObserver(([wpis]) => {
    // wpis.isIntersecting = true, gdy choc kawalek hero jest widoczny
    pasek.classList.toggle('visible', !wpis.isIntersecting);
});

obserwator.observe(hero);