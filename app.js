/* Khedma public pages: the only script. It adds motion and nothing else: no network, no storage, no cookies.
   Every state below has a finished look in the HTML and the stylesheet, so with this file off, or with reduced motion on, the pages still read in full. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var ar = doc.lang === 'ar';
  var AM = ar ? 'ص' : 'AM';
  var PM = ar ? 'م' : 'PM';
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function one(s) { return document.querySelector(s); }
  function all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ready(fn) { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fn); } else { fn(); } }

  ready(function () {
    document.body.classList.remove('nojs');

    // The flip card works whatever the motion setting: it is the visitor's own tap.
    var flip = one('[data-flip]');
    var card = one('[data-flip-card]');
    if (flip && card) {
      flip.addEventListener('click', function () {
        var on = card.classList.toggle('flipped');
        flip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    // The day slider: a time of day moves the sun, the sky and the chips. These are examples, not live availability.
    var range = one('[data-time]');
    var hero = one('.hero');
    if (range && hero) {
      var KF = [[6, [244, 217, 204]], [9, [249, 246, 239]], [13, [227, 238, 236]], [16.5, [245, 205, 186]], [18.5, [92, 74, 90]], [20, [30, 69, 67]], [22, [23, 48, 47]]];
      var chips = all('.chip');
      var set = function (id, name, v) { var el = document.getElementById(id); if (el) { el.setAttribute(name, v); } };
      var opac = function (id, v) { var el = document.getElementById(id); if (el) { el.style.opacity = v; } };
      var clock = function (t) {
        var h = Math.floor(t);
        var m = t % 1 ? '30' : '00';
        var ap = h >= 12 ? PM : AM;
        h = h % 12 || 12;
        return h + ':' + m + ' ' + ap;
      };
      var paint = function (t) {
        var col = KF[KF.length - 1][1];
        for (var i = 0; i < KF.length - 1; i++) {
          if (t >= KF[i][0] && t <= KF[i + 1][0]) {
            var f = (t - KF[i][0]) / (KF[i + 1][0] - KF[i][0]);
            var a = KF[i][1];
            var b = KF[i + 1][1];
            col = [0, 1, 2].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * f); });
            break;
          }
        }
        hero.style.setProperty('--sky', 'rgb(' + col.join(',') + ')');
        hero.style.setProperty('--fg', t >= 17.8 ? '#FFFFFF' : '#212A2F');
        var u = (t - 6) / 16;
        var x = (1 - u) * (1 - u) * 40 + 2 * (1 - u) * u * 500 + u * u * 960;
        var y = (1 - u) * (1 - u) * 210 + 2 * (1 - u) * u * (-80) + u * u * 210;
        var dark = clamp((t - 17.5) / 2);
        ['sun1', 'sun2', 'mn1'].forEach(function (id) { set(id, 'cx', x); set(id, 'cy', y); });
        set('mn2', 'cx', x + 12);
        set('mn2', 'cy', y - 6);
        opac('sun', 1 - dark);
        opac('moon', dark);
        opac('stars', dark * 0.9);
        opac('wins', dark);
        all('[data-tl]').forEach(function (el) { el.textContent = clock(t); });
        var sel = Math.round(t);
        chips.forEach(function (c) {
          var h = parseInt(c.getAttribute('data-h'), 10);
          c.classList.toggle('on', h === sel && !c.classList.contains('bk'));
        });
      };
      range.addEventListener('input', function () { paint(parseFloat(range.value)); });
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          if (c.classList.contains('bk')) { return; }
          range.value = c.getAttribute('data-h');
          paint(parseFloat(range.value));
        });
      });
    }

    // From here on it is scroll motion: skipped when the visitor asked for less motion, or when the page does not scroll.
    if (reduce || doc.scrollHeight - window.innerHeight < 300) { return; }

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rvin'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    all('.rv').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('rv0'); io.observe(el); }
    });

    var story = document.getElementById('story');
    if (story) { story.style.height = '2300px'; }
    var bar = one('[data-progress]');
    var marq = one('[data-marquee]');
    var diary = document.getElementById('diary');
    var dyb = all('[data-dyb]');
    var dyt = all('[data-dyt]');
    var ticking = false;
    function update() {
      ticking = false;
      var h = doc.scrollHeight - window.innerHeight;
      var y = window.pageYOffset || doc.scrollTop || 0;
      if (bar) { bar.style.width = (h > 0 ? 100 * y / h : 0) + '%'; }
      if (marq) { marq.style.transform = 'translateX(' + (-y * 0.5 - 300) + 'px)'; }
      if (story) {
        var r = story.getBoundingClientRect();
        var range2 = r.height - window.innerHeight;
        if (range2 > 200) { story.setAttribute('data-s', String(1 + Math.min(3, Math.floor(clamp(-r.top / range2) * 4)))); }
      }
      if (diary) {
        var q = diary.getBoundingClientRect();
        var n = Math.round(clamp((window.innerHeight * 0.85 - q.top) / (q.height * 0.8)) * 4);
        dyb.forEach(function (el, i) { el.style.background = n > i ? '#DE7E66' : 'transparent'; });
        dyt.forEach(function (el, i) { el.style.strokeDashoffset = n > i ? '0' : '26'; });
      }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.setTimeout(update, 60);
  });
}());
