const items = [...document.querySelectorAll('.faq-item')];
const search = document.querySelector('#faq-search');
const clearButton = document.querySelector('#clear-search');
const count = document.querySelector('#result-count');
const noResults = document.querySelector('#no-results');

function filterFaq() {
  const query = search.value.trim().toLocaleLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matches = item.textContent.toLocaleLowerCase().includes(query);
    item.hidden = !matches;
    if (matches) shown += 1;
  });
  count.textContent = `${shown} ${shown === 1 ? 'question' : 'questions'} shown`;
  noResults.hidden = shown !== 0;
  clearButton.hidden = query.length === 0;
}

search.addEventListener('input', filterFaq);
clearButton.addEventListener('click', () => { search.value = ''; filterFaq(); search.focus(); });
document.querySelector('#expand-all').addEventListener('click', () => items.filter(item => !item.hidden).forEach(item => { item.open = true; }));
document.querySelector('#collapse-all').addEventListener('click', () => items.filter(item => !item.hidden).forEach(item => { item.open = false; }));

let printState = [];
window.addEventListener('beforeprint', () => { printState = items.map(item => item.open); items.forEach(item => { item.open = true; }); });
window.addEventListener('afterprint', () => { items.forEach((item, index) => { item.open = printState[index]; }); });
