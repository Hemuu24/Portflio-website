'use strict';

// Original lightweight implementations inspired by React Bits Blur Text,
// Decrypted Text and Shiny Text. No React runtime required.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('nav a').forEach(link => {
        const active = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(section => navObserver.observe(section));
}

document.querySelectorAll('.section-label>span:first-child').forEach(label => {
  const original = label.textContent;
  const accessible = document.createElement('span');
  accessible.className = 'visually-hidden';
  accessible.textContent = original;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  visual.textContent = original;
  label.replaceChildren(accessible, visual);
  let timer;
  label.addEventListener('pointerenter', () => {
    if (reducedMotion.matches || timer) return;
    let frame = 0;
    timer = setInterval(() => {
      visual.textContent = Array.from(original, (character, index) => {
        if (index < frame / 2 || character === ' ') return character;
        return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)];
      }).join('');
      if (++frame > original.length * 2 || reducedMotion.matches) {
        clearInterval(timer);
        timer = undefined;
        visual.textContent = original;
      }
    }, 25);
  });
});

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
let resetCopy;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText('hemanthnarayanagangula@gmail.com');
    copyButton.querySelector('span').textContent = 'Copied!';
    copyStatus.textContent = 'Email address copied to clipboard.';
  } catch {
    copyStatus.textContent = 'Copy unavailable. Select the email address above to copy it.';
  }
  resetCopy = setTimeout(() => {
    copyButton.querySelector('span').textContent = 'Copy email';
    copyStatus.textContent = '';
  }, 5000);
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Batch pointer work to one update per frame and keep touch scrolling clear.
const hero = document.querySelector('.hero');
const art = document.querySelector('.hero-art');
const assembly = document.querySelector('.reactor-assembly');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let tiltFrame;
let pointerX;
let pointerY;
hero.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType === 'touch' || assembly.classList.contains('mechanism-paused')) return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (tiltFrame !== undefined) return;
  tiltFrame = requestAnimationFrame(() => {
    tiltFrame = undefined;
    const bounds = hero.getBoundingClientRect();
    const x = (pointerX - bounds.left) / bounds.width - 0.5;
    const y = (pointerY - bounds.top) / bounds.height - 0.5;
    assembly.style.setProperty('--tilt-x', `${-y * 5}deg`);
    assembly.style.setProperty('--tilt-y', `${x * 7}deg`);
  });
}, { passive: true });
function resetReactorTilt() {
  cancelAnimationFrame(tiltFrame);
  tiltFrame = undefined;
  assembly.style.removeProperty('--tilt-x');
  assembly.style.removeProperty('--tilt-y');
}
hero.addEventListener('pointerleave', resetReactorTilt);

const motionButton = document.createElement('button');
motionButton.type = 'button';
motionButton.className = 'reactor-motion';
motionButton.setAttribute('aria-pressed', 'false');
motionButton.textContent = 'Pause reactor';
hero.append(motionButton);
let userPaused = false;
let heroVisible = true;
function updateReactorMotion() {
  const paused = userPaused || !heroVisible || document.hidden || reducedMotion.matches;
  assembly.classList.toggle('mechanism-paused', paused);
  motionButton.hidden = reducedMotion.matches;
  motionButton.textContent = userPaused ? 'Resume reactor' : 'Pause reactor';
  motionButton.setAttribute('aria-pressed', String(userPaused));
  if (paused) resetReactorTilt();
}
motionButton.addEventListener('click', () => { userPaused = !userPaused; updateReactorMotion(); });
document.addEventListener('visibilitychange', updateReactorMotion);
reducedMotion.addEventListener('change', updateReactorMotion);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    heroVisible = entries[0].intersectionRatio >= 0.12;
    updateReactorMotion();
  }, { threshold: 0.12 }).observe(art);
}
updateReactorMotion();
