/* ============================================================
   MAIN.JS — Personal Website
   - EmailJS form submission
   - Calendly inline embed init
   - IntersectionObserver scroll animations
   - Navbar: scroll class + active link + mobile toggle
   ============================================================ */

// ============================================================
// ✏️  EmailJS Credentials — doldurun!
//     https://www.emailjs.com → Account → API Keys
// ============================================================
const EMAILJS_PUBLIC_KEY  = 'x5ody7HadTbrH9fgI';
const EMAILJS_SERVICE_ID  = 'service_w3j1di7';
const EMAILJS_TEMPLATE_ID = 'template_2mcij0i';

// ============================================================
// ✏️  Calendly URL — kendi adresinizi yazın
//     https://calendly.com/YOUR_USERNAME
// ============================================================
const CALENDLY_URL = 'https://calendly.com/bakkiris';

// ────────────────────────────────────────────────────────────
//  INIT
// ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initEmailJS();
  initCalendly();
  initContactForm();
  initScrollAnimations();
  initNavbar();
  initMobileMenu();
  setFooterYear();
});

// ────────────────────────────────────────────────────────────
//  EmailJS
// ────────────────────────────────────────────────────────────
function initEmailJS() {
  if (typeof emailjs === 'undefined') return;
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

function initContactForm() {
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const status    = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name    = form.from_name.value.trim();
    const email   = form.reply_to.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setStatus(status, 'Lütfen tüm alanları doldurun.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus(status, 'Geçerli bir e-posta adresi girin.', 'error');
      return;
    }

    // Send
    setLoading(submitBtn, true);
    setStatus(status, '', '');

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      setStatus(status, '✓ Mesajınız iletildi! En kısa sürede dönüş yapacağım.', 'success');
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus(status, 'Bir hata oluştu. Lütfen tekrar deneyin veya doğrudan e-posta gönderin.', 'error');
    } finally {
      setLoading(submitBtn, false);
    }
  });
}

function setLoading(btn, isLoading) {
  btn.disabled = isLoading;
  btn.querySelector('.btn-text').style.display    = isLoading ? 'none'         : '';
  btn.querySelector('.btn-loading').style.display = isLoading ? 'inline-block' : 'none';
}

function setStatus(el, message, type) {
  el.textContent = message;
  el.className   = 'form-status ' + type;
}

// ────────────────────────────────────────────────────────────
//  Calendly
// ────────────────────────────────────────────────────────────
function initCalendly() {
  const widget = document.querySelector('.calendly-inline-widget');
  if (!widget || typeof Calendly === 'undefined') return;

  // widget.js places the iframe via data-url attribute automatically,
  // but we also trigger it explicitly for reliability
  Calendly.initInlineWidget({
    url:            CALENDLY_URL,
    parentElement:  widget,
    prefill:        {},
    utm:            {},
  });
}

// ────────────────────────────────────────────────────────────
//  Scroll Animations (IntersectionObserver)
// ────────────────────────────────────────────────────────────
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

// ────────────────────────────────────────────────────────────
//  Navbar — scroll shadow + active link
// ────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections  = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    // Shadow on scroll
    navbar.classList.toggle('scrolled', window.scrollY > 10);

    // Active section highlight
    const scrollY = window.scrollY + 100;
    let current   = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollY) current = '#' + sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === current);
    });
  }, { passive: true });
}

// ────────────────────────────────────────────────────────────
//  Mobile Hamburger Menu
// ────────────────────────────────────────────────────────────
function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ────────────────────────────────────────────────────────────
//  Footer year
// ────────────────────────────────────────────────────────────
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
