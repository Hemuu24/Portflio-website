const themes = document.querySelectorAll('input[name="theme"]');
function applyTheme(light) {
    document.body.classList.toggle('dark-theme', !light);
    document.getElementById(light ? 'light-theme' : 'dark-theme').checked = true;
}
try {
    applyTheme(localStorage.getItem('theme') === 'light');
} catch {
    applyTheme(false);
}
themes.forEach(input => input.addEventListener('change', () => {
    const light = input.id === 'light-theme';
    applyTheme(light);
    try {
        localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch {
        // Browsers can disable storage and still switch themes for this visit.
    }
}));

const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
menu.hidden = false;
function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
    }
});

// Typing effect for hero section
const words = ["Gamer", "Software Developer", "Web Developer", "AI Enthusiast", "Tech Explorer"];
const dynamicSpan = document.querySelector('.typing-text .dynamic');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 120;
const pauseTime = 1200;

function typeEffect() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dynamicSpan.textContent = 'Software Developer';
        dynamicSpan.classList.remove('show-cursor');
        return;
    }
    const currentWord = words[wordIndex];
    if (isDeleting) {
        dynamicSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        dynamicSpan.classList.remove('show-cursor');
        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeEffect, 400);
        } else {
            setTimeout(typeEffect, typingSpeed / 2);
        }
    } else {
        dynamicSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
            isDeleting = true;
            dynamicSpan.classList.add('show-cursor');
            setTimeout(typeEffect, pauseTime);
        } else {
            dynamicSpan.classList.remove('show-cursor');
            setTimeout(typeEffect, typingSpeed);
        }
    }
}
typeEffect();
