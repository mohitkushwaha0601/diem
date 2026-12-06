(async function displayMotto() {
  const masthead = document.querySelector('.mast-motto');
  if (!masthead) return;
  const url = new URL('mottos.json', document.currentScript.src);
  try {
    const response = await fetch(url);
    if (!response.ok) return;
    const mottos = await response.json();
    if (!Array.isArray(mottos) || !mottos.length) return;
    const motto = mottos[Math.floor(Math.random() * mottos.length)];
    if (typeof motto === 'string' && motto.trim()) masthead.textContent = motto;
  } catch {
    // Keep the HTML fallback when the quote file is unavailable.
  }
})();
