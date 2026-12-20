(() => {
  'use strict';
  const menu = document.getElementById('menu');
  const links = document.getElementById('links');
  const theme = document.getElementById('theme');
  const filters = Array.from(document.querySelectorAll('.filter'));
  const projects = Array.from(document.querySelectorAll('.project'));
  const status = document.getElementById('filterStatus');
  const progress = document.getElementById('scrollProgress');
  const toTop = document.getElementById('backToTop');

  function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const opened = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (!links.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });

  try { if (localStorage.getItem('sy-theme') === 'light') document.body.classList.add('bright'); } catch (_) {}
  const updateThemeLabel = () => theme.setAttribute('aria-label', document.body.classList.contains('bright') ? 'Switch to dark theme' : 'Switch to light theme');
  updateThemeLabel();
  theme.addEventListener('click', () => {
    document.body.classList.toggle('bright'); updateThemeLabel();
    try { localStorage.setItem('sy-theme', document.body.classList.contains('bright') ? 'light' : 'dark'); } catch (_) {}
  });

  filters.forEach(button => button.addEventListener('click', () => {
    let visible = 0;
    const selected = button.dataset.filter;
    projects.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; if (!card.hidden) visible++; });
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    status.textContent = selected === 'all' ? `Showing all ${visible} work areas` : `Showing ${visible} ${button.textContent.trim().toLowerCase()} work area${visible === 1 ? '' : 's'}`;
  }));

  document.getElementById('year').textContent = new Date().getFullYear();
  function updateScroll() {
    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = `${Math.min(100, Math.max(0, window.scrollY / scrollMax * 100))}%`;
    toTop.hidden = window.scrollY < 400;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', () => { updateScroll(); if (window.innerWidth > 600) closeMenu(); });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  updateScroll();
})();
