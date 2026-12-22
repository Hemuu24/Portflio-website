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

// Keep the layered reactor still for touch devices and reduced-motion users.
const hero = document.querySelector('.hero');
const art = document.querySelector('.hero-art');
const assembly = document.querySelector('.reactor-assembly');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let tiltFrame;
let pointerX;
let pointerY;
hero.addEventListener('pointermove', event => {
  if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch' ||
      assembly.classList.contains('mechanism-paused')) return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (tiltFrame !== undefined) return;
  tiltFrame = requestAnimationFrame(() => {
    tiltFrame = undefined;
    const bounds = hero.getBoundingClientRect();
    const x = (pointerX - bounds.left) / bounds.width - 0.5;
    const y = (pointerY - bounds.top) / bounds.height - 0.5;
    assembly.style.setProperty('--tilt-x', `${-y * 8}deg`);
    assembly.style.setProperty('--tilt-y', `${x * 10}deg`);
  });
}, { passive: true });
function resetReactorTilt() {
  cancelAnimationFrame(tiltFrame);
  tiltFrame = undefined;
  assembly.style.removeProperty('--tilt-x');
  assembly.style.removeProperty('--tilt-y');
}
hero.addEventListener('pointerleave', resetReactorTilt);

// Mechanical layers sit on separate CSS 3D planes, rather than one flat image.
const svgNamespace = 'http://www.w3.org/2000/svg';
function gearTeeth(radius, count, width, height, fill) {
  return Array.from({ length: count }, (_, index) =>
    `<rect x="${300 - width / 2}" y="${300 - radius - height / 2}" width="${width}" height="${height}" rx="1.5" fill="${fill}" stroke="#85aeb7" stroke-width=".6" transform="rotate(${index * 360 / count} 300 300)"/>`
  ).join('');
}
function mechanicalLayer(className, markup) {
  const layer = document.createElement('div');
  layer.className = `mechanical-layer ${className}`;
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', '0 0 600 600');
  svg.setAttribute('fill', 'none');
  svg.innerHTML = markup;
  layer.append(svg);
  return layer;
}

// Rotate each SVG as a whole layer, keeping the original 3D depth and timing.
const gears = document.createElement('div');
gears.className = 'mechanical-plane gear-plane';
gears.append(
  mechanicalLayer('drive-gear', `
    <circle cx="300" cy="300" r="239" stroke="#020609" stroke-width="18"/>
    ${gearTeeth(239, 72, 9, 17, '#36505c')}
    <circle cx="300" cy="300" r="232" stroke="#7babb5" stroke-width="2"/>
    <circle cx="300" cy="300" r="245" stroke="#467680" stroke-width="1"/>`),
  mechanicalLayer('counter-gear', `
    ${gearTeeth(150, 48, 7, 13, '#63808a')}
    <circle cx="300" cy="300" r="145" stroke="#051018" stroke-width="8"/>
    <circle cx="300" cy="300" r="141" stroke="#6eabb8" stroke-width="2"/>`)
);

const cage = document.createElement('div');
cage.className = 'mechanical-plane core-plane';
cage.append(mechanicalLayer('core-cage', `
  <circle cx="300" cy="300" r="106" stroke="#0a1820" stroke-width="9"/>
  <circle cx="300" cy="300" r="107" stroke="#c0faff" stroke-width="2" stroke-dasharray="47 65"/>
  ${Array.from({ length: 3 }, (_, index) => `<path d="M276 199L300 213L324 199" stroke="#9bd4dd" stroke-width="4" transform="rotate(${index * 120} 300 300)"/>`).join('')}`));
assembly.append(gears, cage);
document.querySelector('.reactor use[href="#coil"]').parentElement.classList.add('coil-carousel');

const motionButton = document.createElement('button');
motionButton.type = 'button';
motionButton.className = 'reactor-motion';
motionButton.setAttribute('aria-pressed', 'false');
motionButton.textContent = 'Pause reactor';
hero.append(motionButton);
let userPaused = false;
let artVisible = !('IntersectionObserver' in window);
function updateReactorMotion() {
  const paused = userPaused || !artVisible || document.hidden || reducedMotion.matches;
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
    artVisible = entries[0].isIntersecting;
    updateReactorMotion();
  }).observe(art);
}
updateReactorMotion();
