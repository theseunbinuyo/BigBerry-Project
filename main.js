/* ============================
   BIGBERRY Designs Studio
   app.js
   ============================ */

/* ---------- PRELOADER ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    document.body.style.overflow = 'auto';
    initReveal();
  }, 1800);
});
document.body.style.overflow = 'hidden';

/* ---------- CUSTOM CURSOR ---------- */
const dot  = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', e => {
  dot.style.left  = e.clientX + 'px';
  dot.style.top   = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .proj-card, .service-card, .dot, .filter-btn')
  .forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '56px';
      ring.style.height = '56px';
      ring.style.borderColor = 'rgba(201,169,110,.9)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(201,169,110,.6)';
    });
  });

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  backTop.classList.toggle('visible', y > 400);
  updateActiveNav();
});

/* Active nav link on scroll */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(s => {
    const top = s.offsetTop, h = s.offsetHeight, id = s.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
  });
}

/* ---------- HAMBURGER / MOBILE MENU ---------- */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
const mobLinks    = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobLinks.forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}));

/* ---------- HERO SLIDER ---------- */
const heroImgs = document.querySelectorAll('.hero-img');
const heroDots = document.querySelectorAll('.dot');
let heroIdx = 0, heroTimer;

function showHeroSlide(idx) {
  heroImgs[heroIdx].classList.remove('active');
  heroDots[heroIdx].classList.remove('active');
  heroIdx = idx;
  heroImgs[heroIdx].classList.add('active');
  heroDots[heroIdx].classList.add('active');
}

function nextHeroSlide() {
  showHeroSlide((heroIdx + 1) % heroImgs.length);
}

function startHeroTimer() {
  heroTimer = setInterval(nextHeroSlide, 5000);
}

heroDots.forEach(d => d.addEventListener('click', () => {
  clearInterval(heroTimer);
  showHeroSlide(parseInt(d.dataset.idx));
  startHeroTimer();
}));

startHeroTimer();

/* ---------- SCROLL REVEAL ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ---------- STATS COUNTER ---------- */
function animateCounter(el) {
  const target = +el.dataset.target;
  let count = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count;
    if (count >= target) clearInterval(timer);
  }, 25);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: .4 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObs.observe(statsBar);

/* ---------- PROJECT FILTER ---------- */
const filterBtns   = document.querySelectorAll('.filter-btn');
const projCards    = document.querySelectorAll('.proj-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    projCards.forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('hidden', !show);
    });
  });
});

/* ---------- PROJECT MODAL ---------- */
const modal     = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

function openProject(e, title, desc, cat) {
  e.preventDefault();
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent  = desc;
  document.getElementById('modalCat').textContent   = cat.charAt(0).toUpperCase() + cat.slice(1);
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- TESTIMONIALS SLIDER ---------- */
const testiCards = document.querySelectorAll('.testi-card');
const testiDots  = document.querySelectorAll('.tdot');
let testiIdx = 0;

function showTesti(idx) {
  testiCards[testiIdx].classList.remove('active');
  testiDots[testiIdx].classList.remove('active');
  testiIdx = (idx + testiCards.length) % testiCards.length;
  testiCards[testiIdx].classList.add('active');
  testiDots[testiIdx].classList.add('active');
}

document.getElementById('testiPrev').addEventListener('click', () => showTesti(testiIdx - 1));
document.getElementById('testiNext').addEventListener('click', () => showTesti(testiIdx + 1));
testiDots.forEach((d, i) => d.addEventListener('click', () => showTesti(i)));
setInterval(() => showTesti(testiIdx + 1), 6000);

/* ---------- BOOKING FORM ---------- */
document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('bk-name').value.trim();
  const email   = document.getElementById('bk-email').value.trim();
  const service = document.getElementById('bk-service').value;
  const date    = document.getElementById('bk-date').value;
  const time    = document.getElementById('bk-time').value;

  if (!name || !email || !service || !date || !time) {
    showToast('Please fill in all required fields.'); return;
  }
  if (!isValidEmail(email)) { showToast('Please enter a valid email address.'); return; }

  // Simulate booking submission
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Booking...';
  btn.disabled = true;

  setTimeout(() => {
    showToast(`✅ Booking confirmed for ${name} on ${formatDate(date)} at ${time}!`);
    e.target.reset();
    btn.innerHTML = 'Confirm Booking <i class="fa fa-arrow-right"></i>';
    btn.disabled = false;

    // Store booking in localStorage
    const bookings = JSON.parse(localStorage.getItem('havenBookings') || '[]');
    bookings.push({ name, email, service, date, time, ref: generateRef(), status: 'Pending' });
    localStorage.setItem('havenBookings', JSON.stringify(bookings));
  }, 1500);
});

/* ---------- CLIENT AREA TABS ---------- */
const ctabs  = document.querySelectorAll('.ctab');
const panels = document.querySelectorAll('.client-panel');

ctabs.forEach(tab => {
  tab.addEventListener('click', () => {
    ctabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

/* Login Form */
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('lg-email').value.trim();
  const pass  = document.getElementById('lg-pass').value;
  if (!email || !pass) { showToast('Please fill in all fields.'); return; }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Signing in...'; btn.disabled = true;

  setTimeout(() => {
    showToast(`Welcome back! Redirecting to your dashboard...`);
    btn.textContent = 'Sign In'; btn.disabled = false;
  }, 1400);
});

/* Register Form */
document.getElementById('registerForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Creating account...'; btn.disabled = true;
  setTimeout(() => {
    showToast('Account created! Check your email for verification.');
    e.target.reset();
    btn.textContent = 'Create Account'; btn.disabled = false;
  }, 1400);
});

/* Track Project */
document.getElementById('trackForm').addEventListener('submit', e => {
  e.preventDefault();
  const ref = document.getElementById('track-ref').value.trim();
  if (!ref) { showToast('Please enter your project reference.'); return; }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Searching...'; btn.disabled = true;

  setTimeout(() => {
    document.getElementById('trackResult').classList.remove('hidden');
    btn.textContent = 'Track Project'; btn.disabled = false;
    document.getElementById('trackResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 1200);
});

/* ---------- PASSWORD TOGGLE ---------- */
function togglePass(id, btn) {
  const input = document.getElementById(id);
  const icon  = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text'; icon.className = 'fa fa-eye-slash';
  } else {
    input.type = 'password'; icon.className = 'fa fa-eye';
  }
}

/* ---------- CONTACT FORM ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name  = document.getElementById('ct-name').value.trim();
  const email = document.getElementById('ct-email').value.trim();
  const msg   = document.getElementById('ct-message').value.trim();

  if (!name || !email || !msg) { showToast('Please fill in all required fields.'); return; }
  if (!isValidEmail(email)) { showToast('Please enter a valid email address.'); return; }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = 'Sending... <i class="fa fa-spinner fa-spin"></i>'; btn.disabled = true;

  setTimeout(() => {
    showToast(`Message sent! We'll get back to you within 24 hours.`);
    e.target.reset();
    btn.innerHTML = 'Send Message <i class="fa fa-paper-plane"></i>'; btn.disabled = false;
  }, 1500);
});

/* ---------- NEWSLETTER ---------- */
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.querySelector('input').value.trim();
  if (!isValidEmail(email)) { showToast('Please enter a valid email address.'); return; }

  const btn = e.target.querySelector('button');
  btn.textContent = 'Subscribing...'; btn.disabled = true;

  setTimeout(() => {
    showToast('You\'re subscribed! Welcome to the HAVEN community.');
    e.target.reset();
    btn.textContent = 'Subscribe'; btn.disabled = false;
  }, 1000);
});

/* ---------- BACK TO TOP ---------- */
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- CHAT WIDGET ---------- */
let chatOpen = false;
const chatBubble = document.getElementById('chatBubble');
const chatBox    = document.getElementById('chatBox');
const badge      = document.querySelector('.chat-badge');

chatBubble.addEventListener('click', toggleChat);
function toggleChat() {
  chatOpen = !chatOpen;
  chatBox.classList.toggle('open', chatOpen);
  if (chatOpen && badge) badge.style.display = 'none';
}

function quickReply(text) {
  appendUserMsg(text);
  const responses = {
    'Book a consultation': 'Great! You can <a href="#bookings">book your free consultation here</a>. We\'ll get back to you within 2 hours. 📅',
    'View our projects': 'Our portfolio is just above! <a href="#projects">Browse our projects</a> — residential, commercial, and hospitality. ✨',
    'Get pricing info': 'Pricing depends on scope and space. A typical residential project starts at ₦500k. <a href="#bookings">Book a call</a> for a custom quote! 💰'
  };
  setTimeout(() => appendBotMsg(responses[text] || 'Let me connect you with a team member. 😊'), 600);
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text) return;
  appendUserMsg(text);
  input.value = '';
  setTimeout(() => {
    appendBotMsg('Thanks for reaching out! A team member will respond shortly. You can also <a href="#bookings">book a consultation</a> for immediate attention. 🏠');
  }, 800);
}

document.getElementById('chatInput').addEventListener('keypress', e => {
  if (e.key === 'Enter') sendChat();
});

function appendUserMsg(text) {
  const msgs = document.getElementById('chatMessages');
  const d = document.createElement('div');
  d.className = 'chat-msg user'; d.textContent = text;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
}
function appendBotMsg(html) {
  const msgs = document.getElementById('chatMessages');
  const d = document.createElement('div');
  d.className = 'chat-msg bot'; d.innerHTML = html;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
}

/* ---------- SMOOTH SCROLL ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

/* ---------- HELPERS ---------- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function generateRef() {
  return 'HVN-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 999) + 1).padStart(3, '0');
}

/* ---------- SET MIN BOOKING DATE ---------- */
const dateInput = document.getElementById('bk-date');
if (dateInput) {
  const today = new Date();
  today.setDate(today.getDate() + 1);
  dateInput.min = today.toISOString().split('T')[0];
}

/* ---------- INIT ---------- */
// Run reveal if DOM already loaded (after preloader)
if (document.readyState === 'complete') {
  setTimeout(initReveal, 100);
}