/* Small progressive enhancements for the pixel theme. The site works without this file. */
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  var TONES = ['pink', 'mint', 'lilac', 'butter', 'sky'];
  ready(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1) Projects page: wrap each h2 section into a pixel window.
    var article = document.querySelector('.docsContainer .post article > div > span');
    if (article && /\/projects\/?$/.test(location.pathname)) {
      var nodes = Array.prototype.slice.call(article.childNodes);
      var card = null, n = 0;
      nodes.forEach(function (node) {
        if (node.nodeType === 1 && node.tagName === 'H2') {
          card = document.createElement('section');
          card.className = 'px win quest-section tone-' + TONES[n % TONES.length];
          n += 1;
          card.setAttribute('data-quest', 'QUEST ' + String(n).padStart(2, '0'));
          article.insertBefore(card, node);
        }
        if (card) card.appendChild(node);
      });
    }

    // 2) Typewriter dialog on the homepage.
    var typed = document.querySelector('.typed');
    if (typed && !reduce) {
      var full = typed.textContent, i = 0;
      typed.setAttribute('aria-label', full);
      typed.textContent = '';
      typed.classList.add('typing');
      (function tick() {
        i += 1;
        typed.textContent = full.slice(0, i);
        if (i < full.length) setTimeout(tick, 22);
        else typed.classList.remove('typing');
      })();
    }

    // 3) Pop-in reveal for stats, cards and badges.
    var targets = document.querySelectorAll('.stat-blocks, .quest-card, .badge, .quest-section');
    if (!reduce && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('js-reveal');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      targets.forEach(function (t) { io.observe(t); });
    }
  });
})();
