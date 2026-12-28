document.addEventListener('DOMContentLoaded', async () => {
  const list = document.querySelector('#all-articles');
  if (!list) return;
  const filtersRoot = document.querySelector('#category-filters');
  const searchInput = document.querySelector('#article-search');
  const count = document.querySelector('#result-count');
  const clear = document.querySelector('#clear-filters');
  const noResults = document.querySelector('#no-results');
  let articles = [];
  let activeCategory = 'All Work';
  let query = '';

  try {
    const response = await fetch('articles.json');
    if (!response.ok) throw new Error('Portfolio data unavailable');
    articles = await response.json();
  } catch (error) {
    list.innerHTML = '<p class="empty-state">The portfolio data could not be loaded. Check articles.json.</p>';
    return;
  }

  const categories = ['All Work', ...new Set(articles.map(a => a.category).filter(Boolean))];
  filtersRoot.innerHTML = categories.map(category => `<button type="button" class="filter-chip${category === activeCategory ? ' selected' : ''}" data-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join('');

  filtersRoot.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    filtersRoot.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('selected', chip === button));
    render();
  });
  searchInput.addEventListener('input', () => { query = searchInput.value.trim().toLowerCase(); render(); });
  clear.addEventListener('click', () => {
    activeCategory = 'All Work'; query = ''; searchInput.value = '';
    filtersRoot.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('selected', chip.dataset.category === activeCategory));
    render();
  });

  function render() {
    const filtered = articles.filter(article => {
      const categoryMatch = activeCategory === 'All Work' || article.category === activeCategory;
      const searchable = [article.title, article.publication, article.category, article.description].join(' ').toLowerCase();
      return categoryMatch && searchable.includes(query);
    });
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}`;
    list.innerHTML = filtered.map((article, index) => articleMarkup(article, index)).join('');
    noResults.hidden = filtered.length !== 0;
  }
  render();
});
