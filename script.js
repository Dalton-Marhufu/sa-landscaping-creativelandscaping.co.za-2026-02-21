const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal using IntersectionObserver
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// Animated counters with requestAnimationFrame
const counters = document.querySelectorAll('.count');
let countersStarted = false;

function animateCounter(el) {
  const target = Number(el.dataset.target || 0);
  const duration = 1400;
  const start = performance.now();

  function frame(time) {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const statsSection = document.querySelector('.stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(animateCounter);
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}

// Simulated async form submit
const form = document.getElementById('quoteForm');
const statusEl = document.getElementById('formStatus');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    statusEl.textContent = 'Please complete all required fields.';
    statusEl.style.color = '#b42318';
    form.reportValidity();
    return;
  }

  statusEl.textContent = 'Sending your enquiry...';
  statusEl.style.color = '#5f6c75';

  await new Promise(resolve => setTimeout(resolve, 1100));

  statusEl.textContent = 'Thanks! Your enquiry was sent successfully. We will contact you shortly.';
  statusEl.style.color = '#1f5a36';
  form.reset();
});