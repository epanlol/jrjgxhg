// FIRHAN ADIB — INTERACTIVE PERSONAL PROFILE
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toast = document.getElementById('toast');
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  // Theme cycling: four palettes, shared across pages during the current visit.
  const themes = ['default', 'violet', 'lime', 'blue'];
  let themeIndex = themes.indexOf(sessionStorage.getItem('firhanTheme') || 'default');
  if (themeIndex < 0) themeIndex = 0;
  const applyTheme = () => {
    if (themes[themeIndex] === 'default') body.removeAttribute('data-theme');
    else body.setAttribute('data-theme', themes[themeIndex]);
    sessionStorage.setItem('firhanTheme', themes[themeIndex]);
  };
  applyTheme();
  document.querySelectorAll('.theme-button').forEach(button => button.addEventListener('click', () => {
    themeIndex = (themeIndex + 1) % themes.length; applyTheme();
    showToast(`Theme changed: ${themes[themeIndex].toUpperCase()}`);
  }));

  // Mobile navigation.
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuToggle && nav) menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  if (nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

  // Scroll reveal.
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('visible'));

  // Interactive homepage cards.
  document.querySelectorAll('.fact-card').forEach(card => card.addEventListener('click', () => {
    const detail = document.getElementById('factDetail');
    if (detail) detail.innerHTML = `<span class="detail-symbol">✳</span><p>${card.dataset.detail}</p>`;
    document.querySelectorAll('.fact-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
  }));

  // Expandable education timeline.
  document.querySelectorAll('.timeline-trigger').forEach(trigger => trigger.addEventListener('click', () => {
    const item = trigger.closest('.timeline-item');
    const open = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(open));
  }));

  // Gallery filters and lightbox.
  const galleryItems = [...document.querySelectorAll('.gallery-item')];
  const count = document.getElementById('galleryCount');
  document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    let shown = 0;
    galleryItems.forEach(item => {
      const visible = button.dataset.filter === 'all' || item.dataset.category === button.dataset.filter;
      item.hidden = !visible; if (visible) shown++;
    });
    if (count) count.textContent = String(shown).padStart(2, '0');
  }));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  galleryItems.forEach(item => item.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = item.dataset.full; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
  }));
  const closeLightbox = () => { if (lightbox) { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); } };
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // Custom cursor on desktop.
  const dot = document.querySelector('.cursor-dot'), ring = document.querySelector('.cursor-ring');
  if (dot && ring && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    window.addEventListener('mousemove', e => {
      dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`;
    });
    document.querySelectorAll('a,button,.portrait-frame').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  // Portrait surprise / keyboard accessible.
  const portrait = document.getElementById('portraitFrame');
  portrait?.addEventListener('click', () => showToast('Surprise! The best stories are still being written.'));
  portrait?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showToast('Surprise! The best stories are still being written.'); } });

  // Easter egg: type "vroom" anywhere.
  let typed = '';
  document.addEventListener('keydown', e => {
    if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === 'vroom') { showToast('🏁 VROOM! You found the hidden pit stop.'); typed = ''; }
    }
  });
});
