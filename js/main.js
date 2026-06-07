/* ─────────────────────────────────────────
   main.js  –  Portfolio Interactivity
   FUTURE_FS_01 – Future Interns Task 1
───────────────────────────────────────── */

// ─── CUSTOM CURSOR ───────────────────────
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (cursor && cursorFollower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .tag, .skill-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}


// ─── NAVBAR SCROLL ──────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ─── MOBILE NAV TOGGLE ──────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // animate hamburger → X
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'translateY(6px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle?.querySelectorAll('span');
    spans?.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});


// ─── ACTIVE NAV LINK ────────────────────
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  allNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });


// ─── SCROLL REVEAL ──────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.about-text, .about-card, .skill-category, .project-card, .timeline-item, .contact-info, .contact-form, .tag'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});


// ─── SKILL BAR ANIMATION ────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));


// ─── CONTACT FORM ───────────────────────
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Basic validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !subject || !message) {
    showStatus('Please fill in all fields.', 'error');
    return;
  }
  if (!isValidEmail(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  // UI: loading state
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').hidden = true;
  submitBtn.querySelector('.btn-loading').hidden = false;
  formStatus.textContent = '';

  try {
    /*
     ╔══════════════════════════════════════════════════╗
     ║  HOW TO CONNECT EMAILJS (free):                 ║
     ║  1. Sign up at https://emailjs.com              ║
     ║  2. Create a service + template                 ║
     ║  3. Add the EmailJS SDK in index.html:          ║
     ║     <script src="https://cdn.jsdelivr.net/     ║
     ║       npm/@emailjs/browser@3/dist/email.min.js">║
     ║     </script>                                   ║
     ║  4. Replace placeholders below:                 ║
     ║     YOUR_SERVICE_ID, YOUR_TEMPLATE_ID,          ║
     ║     YOUR_PUBLIC_KEY                             ║
     ╚══════════════════════════════════════════════════╝

    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message,
    }, 'YOUR_PUBLIC_KEY');
    */

    // Demo: simulate network delay
    await delay(1500);

    form.reset();
    showStatus('✓ Message sent! I\'ll get back to you soon.', 'success');
  } catch (err) {
    showStatus('Something went wrong. Please try emailing directly.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').hidden = false;
    submitBtn.querySelector('.btn-loading').hidden = true;
  }
});

function showStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className = `form-status ${type}`;
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// ─── SMOOTH ANCHOR SCROLL ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});


// ─── SECTION TAG COUNTER ANIMATION ──────
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + '+'; clearInterval(timer); return; }
    el.textContent = Math.floor(start) + '+';
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(el => {
        const val = parseInt(el.textContent);
        if (!isNaN(val) && val > 1) animateCounter(el, val);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsBlock = document.querySelector('.about-stats');
if (statsBlock) statObserver.observe(statsBlock);


// ─── TYPING EFFECT (hero sub) ───────────
// Runs once on load — the CSS animation handles the hero title
// This adds a subtle blinking caret after the subtitle loads
const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  heroSub.addEventListener('animationend', () => {
    // Subtitle is visible — you can add extra effects here
  }, { once: true });
}


// ─── PROJECT CARD TILT ──────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ─── INIT ────────────────────────────────
console.log('%c FUTURE_FS_01 | Full Stack Portfolio ', 'background:#00e5ff;color:#000;font-weight:bold;padding:4px 8px;border-radius:4px;');
console.log('%c Built for Future Interns Internship ', 'color:#a259ff;');
