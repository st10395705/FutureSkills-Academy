/* =============================================================
   FutureSkills Academy — main.js
   Vanilla JS, organised by feature. Edit freely.
   ============================================================= */

/* === Helper: toast === */
function toast(message) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* === Feature: Mobile navbar toggle === */
(function navbarToggle() {
  const btn = document.querySelector('.nav-toggle');
  const navbar = document.querySelector('.navbar');
  if (!btn || !navbar) return;
  btn.addEventListener('click', () => navbar.classList.toggle('nav-open'));
})();

/* === Feature: Active nav link === */
(function activeNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
})();

/* === Feature: Smooth scroll for in-page hash links === */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    }
  });
});

/* === Feature: Progress bar animation on view === */
(function animateBars() {
  const bars = document.querySelectorAll('.bar > i[data-progress]');
  if (!bars.length || !('IntersectionObserver' in window)) {
    bars.forEach(b => b.style.width = b.dataset.progress + '%');
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.progress + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => io.observe(b));
})();

/* === Feature: Courses filter === */
(function coursesFilter() {
  const chips = document.querySelectorAll('[data-filter]');
  if (!chips.length) return;
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(block => {
        const match = filter === 'all' || block.dataset.category === filter;
        block.style.display = match ? '' : 'none';
      });
    });
  });
})();

/* === Feature: Certificate verification (mock) === */
(function verifyCert() {
  const form = document.getElementById('verify-form');
  if (!form) return;
  const validCodes = ['FSA-2026-001', 'FSA-2026-042', 'FSA-2026-100'];
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input').value.trim().toUpperCase();
    const result = document.getElementById('verify-result');
    if (validCodes.includes(input)) {
      result.textContent = '✓ Verified — Issued by FutureSkills Academy';
      result.className = 'ok';
    } else {
      result.textContent = '✗ No certificate found for that code';
      result.className = 'bad';
    }
  });
})();

/* === Feature: Generic form validation === */
function validateForm(form) {
  let ok = true;
  form.querySelectorAll('[required]').forEach(input => {
    const field = input.closest('.field');
    let valid = !!input.value.trim();
    if (valid && input.type === 'email') {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    }
    if (field) field.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  return ok;
}

document.querySelectorAll('form[data-validate]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form)) { toast('Please fix the highlighted fields'); return; }
    const success = form.querySelector('.form-success');
    if (success) success.classList.add('show');
    toast(form.dataset.successMessage || 'Submitted successfully!');
    form.reset();
    setTimeout(() => success && success.classList.remove('show'), 4000);
  });
});

/* === Feature: Dashboard sidebar toggle === */
(function dashSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const openBtn = document.querySelector('.dash-topbar-toggle');
  const closeBtn = document.querySelector('.sidebar-close');
  if (!sidebar || !openBtn) return;
  let overlay = document.querySelector('.dash-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'dash-overlay';
    document.body.appendChild(overlay);
  }
  const open = () => { sidebar.classList.add('open'); overlay.classList.add('show'); };
  const close = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  openBtn.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
})();

/* === Feature: Dashboard quiz demo === */
(function quizDemo() {
  const quiz = document.getElementById('quiz');
  if (!quiz) return;
  const answerIndex = parseInt(quiz.dataset.answer, 10);
  const opts = quiz.querySelectorAll('.quiz-opts button');
  const score = quiz.querySelector('.quiz-score');
  opts.forEach((b, i) => {
    b.addEventListener('click', () => {
      opts.forEach(x => x.disabled = true);
      if (i === answerIndex) { b.classList.add('correct'); score.textContent = 'Nice! +10 points'; }
      else { b.classList.add('wrong'); opts[answerIndex].classList.add('correct'); score.textContent = 'Not quite — try the next quiz!'; }
    });
  });
})();
