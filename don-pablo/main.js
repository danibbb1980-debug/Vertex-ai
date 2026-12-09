/* Barbearia Don Pablo — interações do rascunho. Sem dependências. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Cabeçalho sólido ao rolar */
  var header = document.querySelector('.site-header');
  var floatBar = document.querySelector('.float');
  var hero = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-solid', y > 24);
    if (hero && floatBar) floatBar.classList.toggle('is-hidden', y < hero.offsetHeight * 0.55);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu mobile */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
    if (open) header.classList.add('is-solid'); else onScroll();
  }
  btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });

  /* Abas de serviço (padrão WAI-ARIA, ativação automática) */
  var tablist = document.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
  var ink = tablist.querySelector('.tab-ink');
  function placeInk(tab) {
    ink.style.width = tab.offsetWidth - 24 + 'px';
    ink.style.transform = 'translateX(' + (tab.offsetLeft + 12) + 'px)';
  }
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    placeInk(tab);
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t, false); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') n = tabs[0];
      else if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  function edge() { tablist.classList.toggle('at-end', tablist.scrollLeft + tablist.clientWidth >= tablist.scrollWidth - 4); }
  tablist.addEventListener('scroll', edge, { passive: true }); edge();
  function current() { return tablist.querySelector('[aria-selected="true"]'); }
  placeInk(current());
  window.addEventListener('resize', function () { placeInk(current()); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placeInk(current()); });

  /* Horário: destaca o dia e diz se está aberto agora (fuso de Brasília) */
  var H = window.DP_HOURS || {};
  var now;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (k) { return parts.filter(function (p) { return p.type === k; })[0].value; };
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
    now = { day: wd, min: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
  } catch (e) { var d = new Date(); now = { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');
  function toMin(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
  var status = document.querySelector('[data-status]');
  if (status) {
    var today = H[String(now.day)];
    var text, open = false;
    if (today && now.min >= toMin(today[0]) && now.min < toMin(today[1])) {
      open = true; text = 'Aberto agora, até as ' + today[1];
    } else if (today && now.min < toMin(today[0])) {
      text = 'Fechado agora. Abre hoje às ' + today[0];
    } else {
      for (var k = 1; k <= 7; k++) {
        var dd = (now.day + k) % 7, h = H[String(dd)];
        if (h) {
          var names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
          text = 'Fechado agora. Abre ' + (k === 1 ? 'amanhã' : names[dd]) + ' às ' + h[0];
          break;
        }
      }
    }
    if (text) { status.textContent = text; status.classList.toggle('is-open', open); status.hidden = false; }
  }

  /* Contador dos números (só inteiros, uma vez) */
  if (!reduce && 'IntersectionObserver' in window) {
    var nums = document.querySelectorAll('.stats .num[data-count]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, end = el.getAttribute('data-count');
        if (!/^\d+$/.test(end)) return;
        var target = +end, t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 900, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = '0';
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());
})();
