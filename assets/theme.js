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
    const star = document.createElement('a');
    star.className = 'repo-star';
    star.href = 'https://github.com/mohitkushwaha0601/diem';
    star.target = '_blank';
    star.rel = 'noopener noreferrer';
    star.setAttribute('aria-label', 'Star Diem on GitHub (opens in a new tab)');
    star.title = 'Star Diem on GitHub';
    star.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>Star';
    document.body.append(control, star);
  });
})();
