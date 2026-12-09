(function () {
  'use strict';
  // Horário por dia da semana (0 = domingo), em minutos desde 00:00
  var HORAS = { 0: null, 1: [540, 900], 2: [540, 1140], 3: [540, 1140], 4: [540, 1140], 5: [540, 1140], 6: [540, 1080] };
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  function agoraSP() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    return { dia: wd, min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10), iso: o.year + '-' + o.month + '-' + o.day };
  }
  function hhmm(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }

  var agora = agoraSP();

  // Status no hero + destaque de hoje na tabela
  var st = document.getElementById('status');
  if (st) {
    var h = HORAS[agora.dia];
    if (h && agora.min >= h[0] && agora.min < h[1]) {
      st.textContent = 'Aberto agora, até ' + hhmm(h[1]);
      st.classList.add('aberto');
    } else {
      var d = agora.dia, txt;
      if (h && agora.min < h[0]) txt = 'Fechado agora. Abre hoje às ' + hhmm(h[0]);
      else {
        for (var i = 1; i <= 7; i++) { d = (agora.dia + i) % 7; if (HORAS[d]) break; }
        txt = 'Fechado agora. Abre ' + (d === (agora.dia + 1) % 7 ? 'amanhã' : DIAS[d]) + ' às ' + hhmm(HORAS[d][0]);
      }
      st.textContent = txt;
    }
  }
  document.querySelectorAll('.horarios tr[data-dias]').forEach(function (tr) {
    if (tr.getAttribute('data-dias').split(' ').indexOf(String(agora.dia)) > -1) tr.classList.add('hoje');
  });

  // Esconde os botões flutuantes no topo, na seção de agendamento e no rodapé
  var wpp = document.getElementById('flutuante');
  if (wpp && 'IntersectionObserver' in window) {
    var vis = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); });
      wpp.classList.toggle('oculto', vis.size > 0);
    }, { threshold: 0.05 });
    ['agendar', 'topo'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    io.observe(document.querySelector('.rodape'));
  }
})();
