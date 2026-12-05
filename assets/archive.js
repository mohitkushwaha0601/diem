const query = document.querySelector('#query');
const months = document.querySelectorAll('.month');
const status = document.querySelector('#status');
document.querySelector('#search-label').hidden = false;

function filterEditions() {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  for (const month of months) {
    let visible = 0;
    for (const row of month.querySelectorAll('li')) {
      const text = row.dataset.search.toLowerCase();
      row.hidden = !words.every(word => text.includes(word));
      if (!row.hidden) visible++;
    }
    month.hidden = visible === 0;
    matches += visible;
  }
  status.textContent = query.value.trim() ? (matches ? matches + (matches === 1 ? ' edition' : ' editions') : 'No editions match your search.') : '';
}
query.addEventListener('input', () => {
  const url = new URL(location.href);
  if (query.value) url.searchParams.set('q', query.value);
  else url.searchParams.delete('q');
  history.replaceState(null, '', url);
  filterEditions();
});
window.addEventListener('pageshow', () => {
  query.value = new URLSearchParams(location.search).get('q') || '';
  filterEditions();
});
