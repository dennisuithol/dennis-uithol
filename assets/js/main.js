(() => {
  const root = document.documentElement;
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('navToggle');

  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('dennis-uithol-theme', next); } catch (e) { /* storage unavailable */ }
  });

  const setMenu = (open) => {
    nav.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('menu-open')));
  document.getElementById('navLinks').addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rotator = document.getElementById('rotator');
  const words = ['Microsoft Teams', 'Microsoft 365', 'Microsoft Azure', 'Direct Routing'];
  let w = 0;
  setInterval(() => {
    rotator.classList.add('out');
    setTimeout(() => {
      w = (w + 1) % words.length;
      rotator.textContent = words[w];
      rotator.classList.remove('out');
    }, 300);
  }, 2800);

  const timer = document.getElementById('callTimer');
  let s = 0;
  setInterval(() => {
    s += 1;
    timer.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, 1000);
})();
