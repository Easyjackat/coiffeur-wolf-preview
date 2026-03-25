// === Coiffeur Wolf - Client-Side JS ===
// Rule: debounce-throttle, transform-performance

// Scroll reveal (IntersectionObserver)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('v');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
  revealObserver.observe(el);
});

// Nav shrink on scroll
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// Counter animation for stats
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target.querySelector('.stat-number');
        if (!el) return;
        const finalText = el.textContent;
        const finalNum = parseFloat(finalText);
        if (isNaN(finalNum)) return;
        const isDecimal = finalText.includes('.');
        const startTime = performance.now();
        const duration = 1500;
        const animate = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
          const current = finalNum * eased;
          el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.stat').forEach((s) => counterObserver.observe(s));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      const overlay = document.getElementById('nav-overlay');
      if (overlay && !overlay.classList.contains('translate-x-full')) {
        closeMobileMenu();
      }
    }
  });
});

// Mobile hamburger menu
const navToggle = document.getElementById('nav-toggle');
const navOverlay = document.getElementById('nav-overlay');

function openMobileMenu() {
  if (!navOverlay || !navToggle) return;
  navOverlay.classList.remove('translate-x-full');
  navOverlay.setAttribute('aria-hidden', 'false');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Menu schliessen');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (!navOverlay || !navToggle) return;
  navOverlay.classList.add('translate-x-full');
  navOverlay.setAttribute('aria-hidden', 'true');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Menu oeffnen');
  document.body.style.overflow = '';
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMobileMenu() : openMobileMenu();
  });
}

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Close mobile menu on link click
document.querySelectorAll('.nav-mobile-link').forEach((link) => {
  link.addEventListener('click', () => closeMobileMenu());
});

// Magnetic button effect (desktop only)
// Rule: hover-vs-tap - only on pointer: fine
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.btn-primary, .nav-cta').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.1;
      const y = (e.clientY - r.top - r.height / 2) * 0.1;
      btn.style.transform = `translateY(-2px) translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // 3D tilt on hero visual
  const heroVisual = document.querySelector('.hero-visual');
  const heroArt = document.querySelector('.hero-art');
  if (heroVisual && heroArt) {
    heroVisual.style.perspective = '1200px';
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroArt.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 4}deg) scale(1.02)`;
      heroArt.style.transition = 'transform 100ms ease-out';
    });
    heroVisual.addEventListener('mouseleave', () => {
      heroArt.style.transform = '';
      heroArt.style.transition = 'transform 600ms cubic-bezier(0.25, 1, 0.5, 1)';
    });
  }
}

// Nav scrolled style
const navStyle = document.createElement('style');
navStyle.textContent = `
  .scrolled { padding-top: 14px !important; padding-bottom: 14px !important; box-shadow: 0 4px 24px -4px rgba(36,33,29,0.06) !important; }
`;
document.head.appendChild(navStyle);
