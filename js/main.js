document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }));
  }

  const featuredRoot = document.querySelector('#featured-articles');
  if (featuredRoot) {
    fetch('articles.json')
      .then(response => { if (!response.ok) throw new Error('Could not load portfolio data'); return response.json(); })
      .then(articles => {
        const featured = articles.filter(article => article.featured).slice(0, 6);
        featuredRoot.innerHTML = featured.length ? featured.map(articleMarkup).join('') : '<p class="empty-state">Add featured writing samples to articles.json to display them here.</p>';
      })
      .catch(() => { featuredRoot.innerHTML = '<p class="empty-state">Portfolio samples could not be loaded. Check that articles.json is present and valid.</p>'; });
  }
});

function articleMarkup(article, index = 0) {
  const safeUrl = /^https:\/\//i.test(article.url || '') ? article.url : '#';
  const description = article.description ? `<p class="article-description">${escapeHTML(article.description)}</p>` : '';
  return `<article class="article-row">
    <div class="article-number">${String(index + 1).padStart(2, '0')}</div>
    <div class="article-main">
      <div class="article-meta"><span>${escapeHTML(article.category || 'Writing')}</span><i></i><span>${escapeHTML(article.publication || 'Publication')}</span>${article.year ? `<i></i><span>${escapeHTML(article.year)}</span>` : ''}</div>
      <h3><a href="${escapeAttribute(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(article.title || 'Untitled article')} <span class="external-arrow">↗</span></a></h3>
      ${description}
    </div>
    <a class="article-visit" href="${escapeAttribute(safeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Read ${escapeAttribute(article.title || 'article')}">Read article <span>↗</span></a>
  </article>`;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function escapeAttribute(value) { return escapeHTML(value); }
