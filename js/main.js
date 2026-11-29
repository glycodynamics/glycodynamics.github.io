// Shared behaviour: mobile nav toggle, active-link highlighting, footer year.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Mark the current page in the nav.
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (a) {
    var target = a.getAttribute('href').split('/').pop() || 'index.html';
    if (target === here) a.classList.add('active');
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Publications renderer (used on publications.html and for "recent" lists on index.html).
window.renderPublications = function (opts) {
  opts = opts || {};
  var pubs = (window.PUBLICATIONS || []).slice();
  var root = document.getElementById(opts.target || 'pub-list');
  if (!root) return;

  var query = (opts.query || '').toLowerCase().trim();
  var year = opts.year || 'all';
  var limit = opts.limit || Infinity;

  var filtered = pubs.filter(function (p) {
    if (year !== 'all' && String(p.year) !== String(year)) return false;
    if (!query) return true;
    var hay = (p.title + ' ' + p.authors.join(' ') + ' ' + p.journal + ' ' + p.year).toLowerCase();
    return query.split(/\s+/).every(function (q) { return hay.indexOf(q) !== -1; });
  }).slice(0, limit);

  var count = document.getElementById(opts.countTarget || 'pub-count');
  if (count) count.textContent = filtered.length + ' of ' + pubs.length + ' publications';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function authors(list) {
    return list.map(function (a) {
      return /^Mishra S/.test(a) ? '<b>' + esc(a) + '</b>' : esc(a);
    }).join(', ');
  }
  function venue(p) {
    var v = '<em>' + esc(p.journal) + '</em> ' + p.year;
    if (p.volume) v += '; ' + esc(p.volume);
    if (p.issue) v += '(' + esc(p.issue) + ')';
    if (p.pages) v += ':' + esc(p.pages);
    return v + '.';
  }

  var html = '';
  var lastYear = null;
  filtered.forEach(function (p) {
    if (opts.groupByYear && p.year !== lastYear) {
      html += '<h2 class="pub-year">' + p.year + '</h2>';
      lastYear = p.year;
    }
    html += '<div class="pub">';
    html += '<div class="title">' + esc(p.title) + (p.preprint ? '<span class="badge">Preprint</span>' : '') + '</div>';
    html += '<div class="authors">' + authors(p.authors) + '</div>';
    html += '<div class="venue">' + venue(p) + '</div>';
    html += '<div class="links">';
    if (p.doi) html += '<a href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener">DOI</a>';
    if (p.pmid) html += '<a href="https://pubmed.ncbi.nlm.nih.gov/' + esc(p.pmid) + '/" target="_blank" rel="noopener">PubMed</a>';
    html += '</div></div>';
  });
  root.innerHTML = html || '<p class="muted">No publications match.</p>';
};
