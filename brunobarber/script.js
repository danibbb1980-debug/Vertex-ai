(function () {
  var FONE = "5519997604308";
  // Horários reais: 0=domingo ... 6=sábado. [abre, fecha] em horas.
  var HORARIO = { 2: [12, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 20] };
  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

  function agoraSP() {
    // Hora local de Poços de Caldas (America/Sao_Paulo), independente do fuso do visitante
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
    return { dia: wd, hora: (+o.hour % 24) + (+o.minute) / 60, iso: o.year + "-" + o.month + "-" + o.day };
  }
  var agora = agoraSP();

  // Tabela de horários: marca hoje e os dias fechados
  document.querySelectorAll(".horas tr").forEach(function (tr) {
    var d = +tr.getAttribute("data-dia");
    if (!HORARIO[d]) tr.classList.add("fechado");
    if (d === agora.dia) tr.classList.add("hoje");
  });

  // Status no hero
  var st = document.querySelector("[data-status]");
  if (st) {
    var h = HORARIO[agora.dia];
    if (h && agora.hora >= h[0] && agora.hora < h[1]) {
      st.innerHTML = "<b>Aberto agora</b>, até as " + h[1] + ":00";
      st.classList.add("aberto");
    } else {
      // próximo dia/horário de abertura
      for (var i = 0; i < 8; i++) {
        var d = (agora.dia + i) % 7, hh = HORARIO[d];
        if (hh && (i > 0 || agora.hora < hh[0])) {
          var quando = i === 0 ? "hoje" : i === 1 ? "amanhã" : DIAS[d];
          st.innerHTML = "Fechado agora. Abre " + quando + " às " + String(hh[0]).padStart(2, "0") + ":00";
          break;
        }
      }
    }
    st.hidden = false;
  }

  // Formulário
  var form = document.getElementById("form");
  var fNome = document.getElementById("f-nome");
  var fServ = document.getElementById("f-servico");
  var fDia = document.getElementById("f-dia");
  var fHora = document.getElementById("f-hora");
  var eDia = document.getElementById("e-dia");

  fDia.min = agora.iso;
  var max = new Date(agora.iso + "T12:00:00"); max.setDate(max.getDate() + 60);
  fDia.max = max.toISOString().slice(0, 10);

  function diaSemana(iso) { return new Date(iso + "T12:00:00").getDay(); }

  function preencheHoras() {
    fHora.innerHTML = "";
    var v = fDia.value, h = v && HORARIO[diaSemana(v)];
    var op = document.createElement("option"); op.value = "";
    op.textContent = !v ? "Escolha o dia primeiro" : h ? "Escolha um horário" : "Dia fechado";
    fHora.appendChild(op);
    if (!h) return;
    for (var t = h[0]; t < h[1]; t += 0.5) {
      if (v === agora.iso && t <= agora.hora) continue;
      var hh = String(Math.floor(t)).padStart(2, "0") + ":" + (t % 1 ? "30" : "00");
      var o = document.createElement("option"); o.value = hh; o.textContent = hh; fHora.appendChild(o);
    }
  }

  function erro(campo, msgEl, msg) {
    if (msg) { msgEl.textContent = msg; msgEl.hidden = false; campo.setAttribute("aria-invalid", "true"); campo.setAttribute("aria-errormessage", msgEl.id); }
    else { msgEl.hidden = true; campo.removeAttribute("aria-invalid"); }
    return !msg;
  }

  function validaDia() {
    var v = fDia.value;
    if (!v) return erro(fDia, eDia, "Escolha um dia.");
    if (v < agora.iso) return erro(fDia, eDia, "Escolha uma data de hoje em diante.");
    var d = diaSemana(v);
    if (!HORARIO[d]) return erro(fDia, eDia, "A barbearia fecha " + (d === 0 ? "aos domingos" : "às segundas") + ". Escolha de terça a sábado.");
    return erro(fDia, eDia, "");
  }

  fDia.addEventListener("change", function () { validaDia(); preencheHoras(); });

  // "Agendar" na tabela de serviços já escolhe o serviço
  document.querySelectorAll("[data-servico]").forEach(function (a) {
    a.addEventListener("click", function () {
      fServ.value = a.getAttribute("data-servico");
      erro(fServ, document.getElementById("e-servico"), "");
      setTimeout(function () { fNome.focus({ preventScroll: true }); }, 400);
    });
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ok = [
      erro(fNome, document.getElementById("e-nome"), fNome.value.trim() ? "" : "Escreva seu nome."),
      erro(fServ, document.getElementById("e-servico"), fServ.value ? "" : "Escolha um serviço."),
      validaDia(),
      erro(fHora, document.getElementById("e-hora"), fHora.value ? "" : "Escolha um horário.")
    ];
    var primeiro = [fNome, fServ, fDia, fHora][ok.indexOf(false)];
    if (primeiro) { primeiro.focus(); return; }

    var d = new Date(fDia.value + "T12:00:00");
    var data = DIAS[d.getDay()] + ", " + String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
    var msg = "Fala, Bruno! Vim pelo site e quero agendar um horário.\n\n" +
      "Nome: " + fNome.value.trim() + "\n" +
      "Serviço: " + fServ.value + "\n" +
      "Dia: " + data + "\n" +
      "Horário preferido: " + fHora.value;
    var url = "https://wa.me/" + FONE + "?text=" + encodeURIComponent(msg);
    var w = window.open(url, "_blank");
    if (w) { w.opener = null; } else { location.href = url; }
  });
})();
