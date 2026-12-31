(() => {
  const button = document.querySelector('#theme');
  const root = document.documentElement;
  const icons = {
    light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
    dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 15.1A9 9 0 018.9 3.3 9 9 0 1020.7 15.1Z"/></svg>'
  };

  function render() {
    const theme = root.dataset.theme || 'light';
    button.innerHTML = icons[theme];
    button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
  }

  function toggle() {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    render();
  }

  let activeTransition;
  render();
  button.addEventListener('click', () => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggle();
      return;
    }
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    root.style.setProperty('--wipe-origin', x + 'px ' + y + 'px');
    root.style.setProperty('--wipe-radius', radius + 'px');
    root.classList.add('theme-wipe');
    const transition = document.startViewTransition(toggle);
    activeTransition = transition;
    transition.finished.finally(() => {
      if (activeTransition !== transition) return;
      root.classList.remove('theme-wipe');
      root.style.removeProperty('--wipe-radius');
      root.style.removeProperty('--wipe-origin');
      activeTransition = null;
    });
  });
})();

// A direct visit has no outgoing document to animate.
window.addEventListener('pagereveal', event => {
  if (event.viewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
  const root = document.documentElement;
  root.classList.add('ink-arrival');
  setTimeout(() => root.classList.remove('ink-arrival'), 1000);
});
