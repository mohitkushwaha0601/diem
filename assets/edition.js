const contents = document.querySelector('.contents');
const narrow = window.matchMedia('(max-width: 760px)');
function setContentsLayout() {
  contents.open = !narrow.matches;
}
setContentsLayout();
narrow.addEventListener('change', setContentsLayout);
contents.querySelector('nav').addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) contents.open = false;
});
