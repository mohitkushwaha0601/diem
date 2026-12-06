(function () {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  document.addEventListener('DOMContentLoaded', function () {
    const control = document.createElement('button');
    control.id = 'theme-switch';
    control.type = 'button';
    control.setAttribute('role', 'switch');
    control.setAttribute('aria-label', 'Dark mode');
    control.setAttribute('aria-checked', String(dark));
    control.addEventListener('click', function () {
      const next = root.dataset.theme !== 'dark';
      root.dataset.theme = next ? 'dark' : 'light';
      control.setAttribute('aria-checked', String(next));
      try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    });
    document.body.appendChild(control);
  });
})();
