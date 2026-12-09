(function () {
  'use strict';
  var WA = '5535992261777';
  var ABRE = 9, FECHA = 19; // terça (2) a sábado (6)
  var DIAS_ABERTOS = [2, 3, 4, 5, 6];

  /* altura do topo fixo, para a rolagem das âncoras não esconder títulos */
  var topo = document.querySelector('.topo');
  function medirTopo() {
    document.documentElement.style.setProperty('--topo-h', topo.offsetHeight + 'px');
  }
  medirTopo();
  window.addEventListener('resize', medirTopo);

  /* menu mobile */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function fecharMenu() {
    nav.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
  }
  btn.addEventListener('click', function () {
    var abrir = btn.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('aberto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { fecharMenu(); btn.focus(); }
  });

  /* hora de Poços de Caldas (America/Sao_Paulo), independente do fuso do visitante */
  function agoraSP() {
    var p = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric',
      year: 'numeric', month: 'numeric', day: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { dia: dias[p.weekday], h: +p.hour + (+p.minute) / 60, y: +p.year, m: +p.month, d: +p.day };
  }
  var agora = agoraSP();
  var aberto = DIAS_ABERTOS.indexOf(agora.dia) > -1 && agora.h >= ABRE && agora.h < FECHA;
  var nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  function proximaAbertura() {
    for (var i = 0; i < 8; i++) {
      var d = (agora.dia + i) % 7;
      if (DIAS_ABERTOS.indexOf(d) < 0) continue;
      if (i === 0 && agora.h < ABRE) return 'abre hoje às 9h';
      if (i === 1) return 'abre amanhã às 9h';
      if (i > 1) return 'abre ' + nomes[d] + ' às 9h';
    }
    return '';
  }
  var frase = aberto ? 'Aberto agora, fecha às 19h' : 'Fechado agora, ' + proximaAbertura();
  var curto = document.querySelector('[data-status]');
  if (curto) { curto.textContent = frase; curto.classList.toggle('aberto', aberto); }
  var longo = document.querySelector('[data-status-longo]');
  if (longo) { longo.textContent = frase; longo.hidden = false; longo.classList.toggle('aberto', aberto); }
  var hoje = document.querySelector('.horarios tr[data-dia="' + agora.dia + '"]');
  if (hoje) hoje.classList.add('hoje');

  /* WhatsApp flutuante: some enquanto o hero (que já tem o botão) está na tela */
  var flut = document.querySelector('.wa-flutuante');
  var hero = document.querySelector('.hero');
  if (flut && hero && 'IntersectionObserver' in window) {
    flut.classList.add('escondido');
    new IntersectionObserver(function (es) {
      flut.classList.toggle('escondido', es[0].isIntersecting);
    }, { threshold: 0.25 }).observe(hero);
  }

  /* formulário de agendamento */
  var form = document.getElementById('form-agendar');
  if (!form) return;
  var hora = document.getElementById('f-hora');
  for (var t = ABRE * 60; t < FECHA * 60; t += 30) {
    var hh = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
    var o = document.createElement('option'); o.value = o.textContent = hh; hora.appendChild(o);
  }
  var dia = document.getElementById('f-dia');
  dia.min = agora.y + '-' + String(agora.m).padStart(2, '0') + '-' + String(agora.d).padStart(2, '0');

  function diaDaSemana(v) {
    var a = v.split('-').map(Number);
    return new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay();
  }
  function marcar(campo, erroId, ok, msg) {
    var erro = document.getElementById(erroId);
    campo.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (ok) { campo.removeAttribute('aria-describedby'); erro.hidden = true; }
    else { if (msg) erro.textContent = msg; erro.hidden = false; campo.setAttribute('aria-describedby', erroId); }
    return ok;
  }
  function validarDia() {
    if (!dia.value) return marcar(dia, 'e-dia', false, 'Escolha um dia de terça a sábado.');
    if (dia.value < dia.min) return marcar(dia, 'e-dia', false, 'Escolha uma data a partir de hoje.');
    var d = diaDaSemana(dia.value);
    if (d === 0 || d === 1) return marcar(dia, 'e-dia', false, 'A Elite fecha às segundas e domingos. Escolha de terça a sábado.');
    return marcar(dia, 'e-dia', true);
  }
  dia.addEventListener('change', validarDia);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = form.nome, serv = form.servico;
    var ok = [
      marcar(nome, 'e-nome', nome.value.trim().length > 1),
      marcar(serv, 'e-servico', !!serv.value),
      validarDia(),
      marcar(hora, 'e-hora', !!hora.value)
    ];
    if (ok.indexOf(false) > -1) {
      var primeiro = form.querySelector('[aria-invalid="true"]');
      if (primeiro) primeiro.focus();
      return;
    }
    var a = dia.value.split('-');
    var dataBR = a[2] + '/' + a[1] + ' (' + nomes[diaDaSemana(dia.value)] + ')';
    var barbeiro = form.querySelector('input[name="barbeiro"]:checked').value;
    var msg = 'Olá! Vim pelo site e quero agendar um horário.\n\n' +
      'Nome: ' + nome.value.trim() + '\n' +
      'Serviço: ' + serv.value + '\n' +
      'Barbeiro: ' + barbeiro + '\n' +
      'Dia: ' + dataBR + '\n' +
      'Horário preferido: ' + hora.value;
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
