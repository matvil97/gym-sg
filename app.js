/* =====================================================
   GYM SAINT GINIEZ — Main Script
   ===================================================== */

// ── Navbar scroll ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Burger menu ────────────────────────────────────────
const burger = document.querySelector('.burger');
const mobileMenu = document.getElementById('mobileMenu');
const mmLinks = document.querySelectorAll('.mm-link');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

mmLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Counter animation ──────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;

  const tick = () => {
    current += step;
    if (current >= target) {
      el.textContent = target + (target >= 100 ? '+' : '');
      return;
    }
    el.textContent = Math.floor(current) + (current >= target * 0.8 && target >= 100 ? '+' : '');
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const countersTriggered = new Set();
const counterEls = document.querySelectorAll('.stat-num[data-target]');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersTriggered.has(entry.target)) {
      countersTriggered.add(entry.target);
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));

// ── Scroll reveal ──────────────────────────────────────
function addReveal(selector, cls = 'reveal', delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add(cls);
    if (delay) el.style.transitionDelay = `${i * delay}s`;
  });
}

addReveal('#about .about-text',   'reveal-right');
addReveal('#about .about-images', 'reveal-left');
addReveal('.perk',         'reveal', 0.08);
addReveal('.coach-card',   'reveal', 0.08);
addReveal('.contact-block','reveal', 0.1);
addReveal('.contact-form', 'reveal-right');
addReveal('.section-header','reveal');
addReveal('#cta-band .cta-band-text', 'reveal-left');
addReveal('#cta-band .btn-primary',   'reveal-right');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── Contact form ───────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = 'Message envoyé !';
  btn.style.background = '#2a2a2a';
  btn.style.color = '#888';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
});

// ── Smooth anchor with offset ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

// ── Cursor trail (desktop only) ────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(255,255,255,0.6);
    transform: translate(-50%,-50%);
    transition: opacity 0.3s, transform 0.15s;
    mix-blend-mode: difference;
  `;
  document.body.appendChild(cursor);

  const ring = document.createElement('div');
  ring.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9998;
    width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2);
    transform: translate(-50%,-50%);
    transition: left 0.12s ease, top 0.12s ease, opacity 0.3s;
  `;
  document.body.appendChild(ring);

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
    ring.style.left   = mx + 'px';
    ring.style.top    = my + 'px';
  });

  document.querySelectorAll('a, button, .coach-card, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      ring.style.transform   = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.transform   = 'translate(-50%,-50%) scale(1)';
    });
  });
}
