(() => {
  const root = document.documentElement;
  root.classList.add('js'); // enables the entrance effects; without this script everything is simply visible
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('navToggle');
  const nextBtn = document.getElementById('next');
  const screens = [...document.querySelectorAll('.screen')];
  const links = [...document.querySelectorAll('#navLinks a, #dots a')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Theme and menu ---------- */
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

  /* ---------- Active screen: the one crossing the middle of the viewport ---------- */
  let current = 0;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('active', entry.isIntersecting);
      if (!entry.isIntersecting) return;
      current = screens.indexOf(entry.target);
      root.dataset.screen = current;
      links.forEach((a) => {
        if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      nextBtn.hidden = current === screens.length - 1;
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  screens.forEach((s) => observer.observe(s));

  /* ---------- One gesture = one screen ----------
     Touch uses CSS scroll snapping. For the mouse wheel and keyboard we step
     ourselves. A screen that does not fit (zoomed text, very low window)
     scrolls normally, so nothing becomes unreachable. */
  const go = (i) => {
    const target = screens[Math.max(0, Math.min(screens.length - 1, i))];
    window.scrollTo({ top: target.offsetTop, behavior: calm.matches ? 'auto' : 'smooth' });
  };
  const paged = () => getComputedStyle(root).scrollSnapType !== 'none'
    && screens[current].offsetHeight <= window.innerHeight + 2;

  let lockedUntil = 0;
  let lastTime = 0;
  let lastDelta = 0;
  addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || !paged()) return;
    e.preventDefault();
    const now = performance.now();
    const delta = Math.abs(e.deltaY);
    // a touchpad keeps sending ever smaller deltas after the swipe: not a new gesture
    const coasting = now - lastTime < 160 && delta < lastDelta;
    lastTime = now;
    lastDelta = delta;
    if (now < lockedUntil || coasting || delta < 4) return;
    lockedUntil = now + 750;
    go(current + Math.sign(e.deltaY));
  }, { passive: false });

  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || !paged()) return;
    const onControl = e.target.closest('a, button, summary');
    let step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (e.key === ' ' && !onControl) step = e.shiftKey ? -1 : 1;
    if (!step) return;
    e.preventDefault();
    go(current + step);
  });
  nextBtn.addEventListener('click', () => go(current + 1));

  /* ---------- Small touches ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  if (calm.matches) return;

  const rotator = document.getElementById('rotator');
  const words = ['Microsoft Teams', 'Direct Routing', 'Microsoft 365', 'Microsoft Azure'];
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
