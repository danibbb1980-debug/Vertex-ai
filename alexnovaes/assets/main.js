(function () {
  var root = document.documentElement;
  requestAnimationFrame(function () { root.classList.add('ready'); });

  // Header ganha fundo ao rolar
  var bar = document.querySelector('.topbar');
  function onScroll() { bar.classList.toggle('is-solid', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Botões flutuantes aparecem depois do hero
  var float = document.getElementById('float');
  var hero = document.getElementById('inicio');
  if ('IntersectionObserver' in window && float && hero) {
    new IntersectionObserver(function (e) {
      float.classList.toggle('is-on', !e[0].isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  } else if (float) { float.classList.add('is-on'); }

  // Horário de hoje, no fuso de Poços de Caldas
  try {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    var mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
    document.querySelectorAll('.hours tr[data-days]').forEach(function (tr) {
      if (tr.dataset.days.split(',').indexOf(String(day)) > -1) tr.classList.add('is-today');
    });
    var close = day === 0 ? null : (day === 6 ? 18 * 60 : 19 * 60);
    var now = document.getElementById('agora');
    if (now) {
      if (close && mins >= 540 && mins < close) {
        now.textContent = 'Aberto agora, até ' + (close / 60) + ':00.';
      } else if (close && mins < 540) {
        now.textContent = 'Fechado agora. Abre hoje às 9:00.';
      } else {
        now.textContent = day === 6 || day === 0 ? 'Fechado agora. Abre segunda às 9:00.' : 'Fechado agora. Abre amanhã às 9:00.';
      }
      now.hidden = false;
    }
  } catch (err) { /* sem destaque de horário */ }
})();
