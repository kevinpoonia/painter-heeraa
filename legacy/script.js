/* ── FASTART PRO v2 – script.js ── */

document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initCustomCursor();
  initNavbar();
  initGSAPAnimations();
});

/* ── SMOOTH SCROLL (Lenis) ─────────────────────────── */
function initLenis() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Hook for ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
}

/* ── CUSTOM CURSOR ─────────────────────────────────── */
function initCustomCursor() {
  const cursorMain = document.querySelector('.cursor-main');
  const cursorOuter = document.querySelector('.cursor-outer');
  
  if (!cursorMain || !cursorOuter) return;

  window.addEventListener('mousemove', (e) => {
    gsap.to(cursorMain, { x: e.clientX, y: e.clientY, duration: 0, ease: 'none' });
    gsap.to(cursorOuter, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' });
  });

  document.querySelectorAll('a, button, .masonry-item, .exp-media').forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursorOuter, { scale: 1.8, backgroundColor: 'rgba(200,85,42,0.1)', borderColor: 'transparent', duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(cursorOuter, { scale: 1, backgroundColor: 'transparent', borderColor: 'var(--accent-terra)', duration: 0.3 });
    });
  });
}

/* ── NAVBAR SCROLL EFFECT ──────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

/* ── GSAP ANIMATIONS v2 ────────────────────────────── */
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // 1. HERO SPLIT REVEAL
  const heroTL = gsap.timeline();
  heroTL.from('.hero-visual img', {
    scale: 1.3,
    duration: 1.8,
    ease: 'power4.out'
  })
  .from('.staggered-title span', {
    y: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 1.2,
    ease: 'power4.out'
  }, '-=1.2')
  .from('.hero-content-v2 p, .hero-stats-v2, .hero-content-v2 .btn-v2', {
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.8');

  // 2. EXPERIENCE BLOCKS (Parallax & Reveal)
  document.querySelectorAll('.experience-block').forEach(block => {
    const img = block.querySelector('.exp-media img');
    const info = block.querySelector('.exp-info');

    gsap.from(img, {
      scrollTrigger: {
        trigger: block,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5
      },
      scale: 1.15,
      y: -50
    });

    gsap.from(info.children, {
      scrollTrigger: {
        trigger: block,
        start: 'top 80%'
      },
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out'
    });
  });

  // 3. MASONRY REVEAL
  gsap.from('.masonry-item', {
    scrollTrigger: {
      trigger: '.masonry-grid',
      start: 'top 85%'
    },
    y: 60,
    opacity: 0,
    stagger: 0.05,
    duration: 0.8,
    ease: 'power3.out'
  });

  // 4. STUDIO SECTION PARALLAX
  gsap.to('#studio-v2 img', {
    scrollTrigger: {
      trigger: '#studio-v2',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    },
    y: 50,
    scale: 1.1
  });

  // 5. TEXT STAGGER REVEAL FOR ALL TITLES
  document.querySelectorAll('.section-tag').forEach(tag => {
    gsap.from(tag, {
      scrollTrigger: {
        trigger: tag,
        start: 'top 90%'
      },
      x: -20,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    });
  });
}
