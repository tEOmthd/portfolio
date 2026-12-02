// Scroll fluide et apparitions au défilement, comme sur sites.teomathiaud.fr.
// Chargé après l'affichage de la page ; rien ne bouge si le visiteur a demandé moins d'animations.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const EASE = 'expo.out';
const START = 'top 88%';

export function initMotion() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  window.__motionReady = true;

  gsap.registerPlugin(ScrollTrigger);

  /* Scroll fluide */
  const lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Ancres : défilement fluide, en laissant la place de la barre collée en haut
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains('skip-link')) return;
    const id = link.getAttribute('href');
    const target = id === '#top' ? 0 : document.querySelector(id);
    if (target === null) return;
    event.preventDefault();
    const offset = -(document.querySelector('.site-header')?.offsetHeight ?? 0) - 16;
    lenis.scrollTo(target, { duration: 1.4, offset });
    history.replaceState(null, '', id);
  });

  /* Titres : les mots montent */
  document.querySelectorAll('[data-split]').forEach(el => {
    const words = el.querySelectorAll('.wi');
    ScrollTrigger.create({
      trigger: el,
      start: START,
      once: true,
      onEnter: () => gsap.fromTo(words, { yPercent: 115, y: 0 }, { yPercent: 0, duration: 1.15, ease: EASE, stagger: 0.06 }),
    });
  });

  /* Textes qui apparaissent, seuls ou en groupe */
  const fadeIn = (targets, trigger, stagger = 0) =>
    ScrollTrigger.create({
      trigger,
      start: START,
      once: true,
      onEnter: () =>
        gsap.fromTo(targets, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: EASE, stagger, delay: 0.1 }),
    });
  document.querySelectorAll('[data-reveal]').forEach(el => fadeIn(el, el));
  document.querySelectorAll('[data-reveal-group]').forEach(group => fadeIn([...group.children], group, 0.08));

  /* Images : la fenêtre s'ouvre et l'image se pose */
  document.querySelectorAll('[data-clip]').forEach(box => {
    gsap.fromTo(box,
      { clipPath: 'inset(10% 6% 10% 6% round 16px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none', scrollTrigger: { trigger: box, start: 'top 95%', end: 'top 45%', scrub: true } });
    const img = box.matches('img') ? null : box.querySelector('img');
    if (img) {
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });

  // Un bloc replié qui s'ouvre décale la suite de la page
  document.addEventListener('toggle', () => ScrollTrigger.refresh(), true);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
