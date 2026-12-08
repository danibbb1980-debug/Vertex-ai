(function () {
  var topo = document.querySelector('[data-topo]');
  var fixo = document.querySelector('[data-fixo]');
  var hero = document.getElementById('inicio');

  function onScroll() { topo.classList.toggle('is-solido', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Ações fixas aparecem depois que o hero sai de vista
  if ('IntersectionObserver' in window && hero && fixo) {
    new IntersectionObserver(function (e) {
      fixo.classList.toggle('is-visivel', !e[0].isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  } else if (fixo) { fixo.classList.add('is-visivel'); }

  // Horário de Poços de Caldas (America/Sao_Paulo)
  var horas = { 0: null, 1: [9, 18], 2: [9, 19], 3: [9, 16], 4: [9, 19], 5: [9, 19], 6: [9, 16] };
  var agora;
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var m = {}; p.forEach(function (x) { m[x.type] = x.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    agora = { dia: dias[m.weekday], h: parseInt(m.hour, 10) + parseInt(m.minute, 10) / 60 };
  } catch (e) { var d = new Date(); agora = { dia: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }

  var linha = document.querySelector('.horarios tr[data-dia="' + agora.dia + '"]');
  if (linha) linha.classList.add('is-hoje');

  var status = document.querySelector('[data-status]');
  if (status) {
    var hoje = horas[agora.dia];
    if (hoje && agora.h >= hoje[0] && agora.h < hoje[1]) {
      status.textContent = 'Aberto agora, até às ' + hoje[1] + 'h';
      status.classList.add('is-aberto');
    } else {
      var prox = agora.dia, txt;
      if (hoje && agora.h < hoje[0]) { txt = 'hoje às 9h'; }
      else {
        var nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
        do { prox = (prox + 1) % 7; } while (!horas[prox]);
        txt = (prox === (agora.dia + 1) % 7 ? 'amanhã' : nomes[prox]) + ' às 9h';
      }
      status.textContent = 'Fechado agora. Abre ' + txt;
    }
    status.hidden = false;
  }

  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();
})();
