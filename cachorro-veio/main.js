(() => {
  "use strict";
  const FONE = "5511991384327";
  const ABERTURA = "Fala! Vim pelo site e quero agendar um horário.";
  // getDay(): 0 dom ... 6 sáb. [abre, fecha] em minutos
  const HORARIO = { 2: [570, 1080], 3: [570, 1080], 4: [570, 1080], 5: [570, 1080], 6: [540, 960] };
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  // Hora de Brasília, independente do fuso de quem abre o site
  const agoraBR = () => {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const v = Object.fromEntries(p.map((x) => [x.type, x.value]));
    return { data: new Date(+v.year, +v.month - 1, +v.day), min: (+v.hour % 24) * 60 + +v.minute };
  };
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");

  /* ---------- aberto agora? ---------- */
  const hoje = document.getElementById("hoje");
  if (hoje) {
    const { data, min } = agoraBR();
    const h = HORARIO[data.getDay()];
    const aberto = h && min >= h[0] && min < h[1];
    hoje.innerHTML = aberto
      ? '<span class="aberto">aberto agora</span>, até ' + hhmm(h[1])
      : "fechado agora";
    hoje.hidden = false;
  }

  /* ---------- formulário ---------- */
  const form = document.getElementById("form-agendar");
  if (form) {
    const dia = form.elements.dia;
    const hora = form.elements.hora;
    const { data: hojeData, min: agoraMin } = agoraBR();

    for (let i = 0, achados = 0; achados < 14 && i < 30; i++) {
      const d = new Date(hojeData);
      d.setDate(d.getDate() + i);
      const h = HORARIO[d.getDay()];
      if (!h) continue;
      if (i === 0 && agoraMin > h[1] - 60) continue; // hoje já está no fim do expediente
      const rotulo = (i === 0 ? "Hoje, " : i === 1 ? "Amanhã, " : "") + DIAS[d.getDay()] + ", " + d.getDate() + " " + MESES[d.getMonth()];
      const o = new Option(rotulo.charAt(0).toUpperCase() + rotulo.slice(1), d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate());
      o.dataset.inicio = i === 0 ? String(Math.ceil((agoraMin + 30) / 30) * 30) : "";
      o.dataset.dow = d.getDay();
      o.dataset.texto = DIAS[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1);
      dia.add(o);
      achados++;
    }

    const montarHoras = () => {
      hora.length = 0;
      const op = dia.selectedOptions[0];
      if (!op || !op.value) { hora.add(new Option("Escolha o dia antes", "")); return; }
      const [abre, fecha] = HORARIO[op.dataset.dow];
      const inicio = Math.max(abre, +op.dataset.inicio || 0);
      hora.add(new Option("Escolha o horário", ""));
      hora.add(new Option("Tanto faz, o primeiro livre", "o primeiro horário livre"));
      for (let m = inicio; m <= fecha - 30; m += 30) hora.add(new Option(hhmm(m), hhmm(m)));
    };
    dia.addEventListener("change", () => { montarHoras(); limpar(dia); });
    montarHoras();

    const erro = (campo, mostrar) => {
      const p = document.getElementById("erro-" + campo.id);
      if (p) p.hidden = !mostrar;
      campo.setAttribute("aria-invalid", mostrar ? "true" : "false");
    };
    const limpar = (campo) => { if (campo.value.trim()) erro(campo, false); };
    ["nome", "servico", "hora"].forEach((n) => form.elements[n].addEventListener("input", (e) => limpar(e.target)));
    ["servico", "hora"].forEach((n) => form.elements[n].addEventListener("change", (e) => limpar(e.target)));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const campos = [form.elements.nome, form.elements.servico, dia, hora];
      let primeiro = null;
      campos.forEach((c) => {
        const vazio = !c.value.trim() && !(c === hora && !dia.value); // sem dia, o erro é só do dia
        erro(c, vazio);
        if (vazio && !primeiro) primeiro = c;
      });
      if (primeiro || !hora.value) { (primeiro || dia).focus(); return; }

      const msg = [
        ABERTURA,
        "",
        "Nome: " + form.elements.nome.value.trim(),
        "Serviço: " + form.elements.servico.value,
        "Dia: " + dia.selectedOptions[0].dataset.texto,
        "Horário preferido: " + hora.value,
      ].join("\n");
      const url = "https://wa.me/" + FONE + "?text=" + encodeURIComponent(msg);
      document.getElementById("form-status").textContent = "Abrindo o WhatsApp com a mensagem pronta. É só enviar.";
      const janela = window.open(url, "_blank");
      if (janela) janela.opener = null;
      else window.location.href = url; // pop-up bloqueado: abre na mesma aba
    });
  }

  /* ---------- botão flutuante ---------- */
  const flutuante = document.querySelector(".zap-flutuante");
  const hero = document.querySelector(".hero-acao");
  const agendar = document.getElementById("agendar");
  if (flutuante && "IntersectionObserver" in window) {
    const visivel = new Map();
    const atualizar = () => {
      const esc = [...visivel.values()].some(Boolean);
      flutuante.classList.toggle("escondido", esc);
      flutuante.tabIndex = esc ? -1 : 0;
      flutuante.setAttribute("aria-hidden", esc ? "true" : "false");
    };
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => visivel.set(en.target, en.isIntersecting));
      atualizar();
    }, { threshold: 0.05 });
    [hero, agendar].forEach((el) => el && io.observe(el));
  }
})();
