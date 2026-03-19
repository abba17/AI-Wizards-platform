/* ============================================================
   AI Wizards Platform — Main JavaScript
   ============================================================ */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ---- Mobile menu ----
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ---- Pricing toggle ----
const monthlyBtn = document.getElementById('monthlyBtn');
const annualBtn = document.getElementById('annualBtn');
const priceAmounts = document.querySelectorAll('.price-amount');

monthlyBtn.addEventListener('click', () => {
  monthlyBtn.classList.add('active');
  annualBtn.classList.remove('active');
  priceAmounts.forEach(el => {
    el.textContent = el.dataset.monthly;
  });
});

annualBtn.addEventListener('click', () => {
  annualBtn.classList.add('active');
  monthlyBtn.classList.remove('active');
  priceAmounts.forEach(el => {
    el.textContent = el.dataset.annual;
  });
});

// ---- Scroll fade-in animation ----
const fadeEls = document.querySelectorAll(
  '.feature-card, .platform-card, .usecase-card, .integration-card, .pricing-card, .setup-step, .agency-feature'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Stagger fade-in for grid items ----
document.querySelectorAll('.features-grid, .platform-grid, .usecases-grid, .integrations-grid, .pricing-grid').forEach(grid => {
  const children = grid.querySelectorAll('.fade-in');
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});
