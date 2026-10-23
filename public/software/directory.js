const search = document.querySelector('#search');
const family = document.querySelector('#family');
const stage = document.querySelector('#stage');
const cards = [...document.querySelectorAll('.card')];
function filter() {
 const term = search.value.trim().toLocaleLowerCase();
 let count = 0;
 for (const card of cards) {
  card.hidden = !(card.dataset.search.includes(term) && (!family.value || card.dataset.family === family.value) && (!stage.value || card.dataset.status === stage.value));
  if (!card.hidden) count++;
 }
 document.querySelector('#results').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
 document.querySelector('#empty').hidden = count !== 0;
}
search.addEventListener('input', filter);
family.addEventListener('change', filter);
stage.addEventListener('change', filter);
document.querySelector('form').addEventListener('reset', () => setTimeout(filter, 0));
filter();
search.addEventListener('keydown', (e) => {
 if (e.key === 'Escape') {
  e.preventDefault();
  search.value = '';
  filter();
 }
});
