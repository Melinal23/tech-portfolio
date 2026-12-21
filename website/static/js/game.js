/* Small progressive enhancements for the pixel theme. The site works without this file. */
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  var TONES = ['pink', 'mint', 'lilac', 'butter', 'sky'];
  var HEART = '<svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">' +
    [['.kk.kk.'], ['kpwkppk'], ['kppppPk'], ['.kpppk.'], ['..kPk..'], ['...k...']].map(function (r, y) {
      return r[0].split('').map(function (c, x) {
        var f = { k: '#4a3a5c', p: '#ff8fb7', P: '#e86a98', w: '#fff' }[c];
        return f ? '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + f + '"/>' : '';
      }).join('');
    }).join('') + '</svg>';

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

    // 4) Konami code: ↑↑↓↓←→←→BA → it rains hearts.
    var code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    var pos = 0;
    document.addEventListener('keydown', function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = (k === code[pos]) ? pos + 1 : (k === code[0] ? 1 : 0);
      if (pos === code.length) { pos = 0; heartRain(); }
    });

    function heartRain() {
      toast();
      if (reduce) return;
      for (var h = 0; h < 36; h++) {
        var el = document.createElement('div');
        el.className = 'rain-heart';
        el.innerHTML = HEART;
        el.style.left = (Math.random() * 100) + 'vw';
        el.style.animationDelay = (Math.random() * 1.6) + 's';
        el.style.animationDuration = (2.4 + Math.random() * 1.8) + 's';
        var s = 18 + Math.round(Math.random() * 3) * 7;
        el.style.width = s + 'px';
        document.body.appendChild(el);
        setTimeout((function (x) { return function () { x.remove(); }; })(el), 6000);
      }
    }

    function toast() {
      var t = document.createElement('div');
      t.className = 'px toast';
      t.innerHTML = HEART + '<div><strong>Secret unlocked!</strong><small>+100 friendship points</small></div>';
      document.body.appendChild(t);
      setTimeout(function () { t.classList.add('show'); }, 20);
      setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 400); }, 3000);
    }
  });
})();
