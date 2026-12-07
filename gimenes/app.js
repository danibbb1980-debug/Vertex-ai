(function () {
  'use strict';
  var WPP = '5535988595885';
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

  // Formulário → WhatsApp
  var f = document.getElementById('form-agenda');
  if (f) {
    var data = f.data, hora = f.horario;
    data.min = agora.iso;

    function diaDe(v) { var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); }
    function erro(campo, msg) {
      var el = document.getElementById('e-' + campo.id);
      el.textContent = msg || '';
      if (msg) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
    }
    function preencheHoras() {
      hora.innerHTML = '';
      erro(data); erro(hora);
      if (!data.value) { hora.disabled = true; hora.add(new Option('Escolha a data primeiro', '')); return; }
      var h = HORAS[diaDe(data.value)];
      if (!h) { hora.disabled = true; hora.add(new Option('Fechado neste dia', '')); erro(data, 'Domingo a barbearia está fechada. Escolha outro dia.'); return; }
      var inicio = h[0];
      if (data.value === agora.iso) inicio = Math.max(inicio, Math.ceil((agora.min + 30) / 30) * 30);
      hora.add(new Option('Escolha um horário', ''));
      for (var m = inicio; m <= h[1] - 30; m += 30) hora.add(new Option(hhmm(m), hhmm(m)));
      if (hora.options.length === 1) { hora.innerHTML = ''; hora.add(new Option('Sem horários hoje', '')); hora.disabled = true; erro(data, 'Hoje não há mais horários. Escolha outro dia.'); return; }
      hora.disabled = false;
    }
    data.addEventListener('change', preencheHoras);
    [f.nome, f.servico, hora].forEach(function (c) { c.addEventListener('change', function () { if (c.value) erro(c); }); });

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, primeiro = null;
      function checa(c, msg) { if (!c.value.trim()) { erro(c, msg); ok = false; primeiro = primeiro || c; } }
      checa(f.nome, 'Escreva seu nome.');
      checa(f.servico, 'Escolha um serviço ou combo.');
      if (!data.value) checa(data, 'Escolha a data.');
      else if (data.getAttribute('aria-invalid') === 'true') { ok = false; primeiro = primeiro || data; }
      if (!hora.disabled) checa(hora, 'Escolha o horário.');
      if (!ok) { primeiro.focus(); return; }
      var p = data.value.split('-'), dia = DIAS[diaDe(data.value)];
      var msg = 'Olá, vim pelo site e gostaria de agendar um horário.\n\n' +
        'Nome: ' + f.nome.value.trim() + '\n' +
        'Serviço: ' + f.servico.value + '\n' +
        'Data: ' + dia + ', ' + p[2] + '/' + p[1] + '/' + p[0] + '\n' +
        'Horário: ' + hora.value;
      if (f.obs.value.trim()) msg += '\nObservação: ' + f.obs.value.trim();
      var url = 'https://wa.me/' + WPP + '?text=' + encodeURIComponent(msg);
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else location.href = url;
    });
  }

  // Esconde o botão flutuante quando o formulário ou o rodapé estão na tela
  var wpp = document.getElementById('wpp');
  if (wpp && 'IntersectionObserver' in window) {
    var vis = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); });
      wpp.classList.toggle('oculto', vis.size > 0);
    }, { threshold: 0.05 });
    ['form-agenda', 'topo'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    io.observe(document.querySelector('.rodape'));
  }
})();
