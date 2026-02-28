// WhatsApp configuration
// ضع هنا رقم الواتساب بصيغة دولية بدون + (مثال: 9665XXXXXXXX)
const WHATSAPP_NUMBER = '966550260080';

const WHATSAPP_MESSAGES = {
  consult:
    'مرحباً، أرغب في حجز استشارة مجانية بخصوص نظام دفترة أو Odoo ERP ومعرفة الأنسب لمنشأتي.',
  quote:
    'مرحباً، أود طلب عرض سعر مخصص لتطبيق نظام Odoo ERP بناءً على حجم منشأتي واحتياجي الفعلي.'
};

function buildWhatsAppUrl(type = 'consult') {
  const base = 'https://wa.me/';
  const message = encodeURIComponent(WHATSAPP_MESSAGES[type] || WHATSAPP_MESSAGES.consult);
  return `${base}${WHATSAPP_NUMBER}?text=${message}`;
}

function setupWhatsAppButtons() {
  const buttons = document.querySelectorAll('[data-whatsapp]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-whatsapp') || 'consult';
      const url = buildWhatsAppUrl(type);
      window.open(url, '_blank');
    });
  });
}

// Scroll reveal animations
function setupScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// Sticky navbar style on scroll
function setupNavbarOnScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const toggleClass = () => {
    if (window.scrollY > 10) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  };

  toggleClass();
  window.addEventListener('scroll', toggleClass);
}

// Mobile navbar toggle
function setupMobileNavToggle() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.navbar__toggle');
  const mobileNav = document.querySelector('.navbar__nav--mobile');

  if (!navbar || !toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    navbar.classList.toggle('navbar--open');
  });

  // Close menu when clicking a mobile nav link
  mobileNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('navbar--open');
    });
  });

  // Close on resize back to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navbar.classList.remove('navbar--open');
    }
  });
}

// Smooth scroll adjustment (optional; CSS already handles basics)
function setupSmoothScrollLinks() {
  const navLinks = document.querySelectorAll('.navbar__nav a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const rect = targetEl.getBoundingClientRect();
        const offset = window.pageYOffset + rect.top - 80; // compensate navbar
        window.scrollTo({
          top: offset,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Footer year
function setCurrentYear() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupWhatsAppButtons();
  setupScrollReveal();
  setupNavbarOnScroll();
  setupMobileNavToggle();
  setupSmoothScrollLinks();
  setCurrentYear();
});


